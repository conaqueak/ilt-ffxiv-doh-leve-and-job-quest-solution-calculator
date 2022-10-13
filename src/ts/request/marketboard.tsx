import axios from 'axios';

import CustomizationStore from '../../store/customization';
import CSVStore from '../../store/csv';

import deepCopy from '../../utils/deepCopy';

export default function sendRequest(datacenterID: number) {
    CustomizationStore.marketboardRequestingUpdate(true);

    const timeBegin: number = new Date().valueOf();

    let datacenterName: string = '';
    for(let i in CustomizationStore.dataCenterList) {
        if(datacenterID == CustomizationStore.dataCenterList[i].id) {
            datacenterName = CustomizationStore.dataCenterList[i].name;
            break;
        }
    }

    console.log(`接收到${datacenterName}大区市场布告板数据装载任务，即将开始发送请求。\n请留意：请求过程中会不时发生页面渲染暂停现象，届时操作体验可能会收到影响。`);

    let itemIDsOriginal: number[] = [];
    let itemIDsGrouped: string[] = [];
    let itemIDsRequestFailed: string[] = [];
    for(let i in CSVStore.item) {
        itemIDsOriginal.push(CSVStore.item[i].id);
    }
    for(let i = 0; i < itemIDsOriginal.length; i += 100) {
        itemIDsGrouped.push(itemIDsOriginal.slice(i, i + 100).join(','));
    }
    let progress = 0;
    let retry = 0;

    CustomizationStore.marketboardStatusUpdate(progress, itemIDsGrouped.length, datacenterName);

    function sendRequest(itemIDs: string) {
        if(itemIDs == undefined) return;
        // ?listings=30&entries=0&statsWithin=0&entriesWithin=0
        return axios.get(`http://universalis.app/api/v2/${datacenterName}/${itemIDs}`)
        .then((response) => {
            progress++;
            CustomizationStore.marketboardStatusUpdate(progress, itemIDsGrouped.length, datacenterName);
            return response;
        })
        .catch((response) => {
            itemIDsRequestFailed.push(response.config.url);
        });
    }

    function failedRequestRetry(itemIDs: string[]) {
        retry++;
        let output: string[] = [];
        function indexOfWithOrder(string: string, character: string, index: number) {
            let result = string.indexOf(character);
            for(let i = 0; i < index; i++){
                result = string.indexOf(character, result + 1);
            }
            return result;
        }
        for(let i in itemIDs) {
            output.push(itemIDs[i].substring(indexOfWithOrder(itemIDs[i], '/', 5) + 1, itemIDs[i].indexOf('?')));
        }
        itemIDsRequestFailed = [];
        console.log(`正在发起第${retry}次重试。`);
        sendMultipleRequest(output);
    }

    function sendMultipleRequest(itemIDs: string[], beginning: number = 0) {
        let i = beginning;
        axios.all([sendRequest(itemIDs[i]), sendRequest(itemIDs[i + 1]), sendRequest(itemIDs[i + 2]), sendRequest(itemIDs[i + 3]), sendRequest(itemIDs[i + 4]), sendRequest(itemIDs[i + 5]), sendRequest(itemIDs[i + 6]), sendRequest(itemIDs[i + 7]), sendRequest(itemIDs[i + 8]), sendRequest(itemIDs[i + 9]), sendRequest(itemIDs[i + 10]), sendRequest(itemIDs[i + 11]), sendRequest(itemIDs[i + 12]), sendRequest(itemIDs[i + 13]), sendRequest(itemIDs[i + 14])])
        .then(axios.spread((...response: any) => {
            console.log(response);
            for(let i in response) {
                if(response[i] == undefined) break;
                // 将数据加工后添加至CSVStore的item中
                for(let j in CSVStore.item) {
                    // 添加市场布告板价格、数量、服务器信息
                    for(let k in response[i].data.items) {
                        if(CSVStore.item[j].id == k) {
                            let item = deepCopy(CSVStore.item);
                            let marketPrice = 0, marketAmount: number | string = 0, marketServers: any[] = [];
                            for(let l in response[i].data.items[k].listings) {
                                const record = response[i].data.items[k].listings[l];
                                // 为避免极端数据影响整体价格，施加限制
                                if(record.pricePerUnit > 100000) continue;
                                marketAmount += record.quantity;
                                marketPrice += record.pricePerUnit * record.quantity;
                                if(record.worldName.replace(/"/g, '') == '白银乡' || record.worldName.replace(/"/g, '') == '白金幻象') {
                                    if(marketServers.length < 5 && !marketServers.includes(record.worldName.replace(/"/g, '').slice(1, 2))) {
                                        marketServers.push(record.worldName.replace(/"/g, '').slice(1, 2));
                                        marketServers.push(1);
                                    } else if(marketServers.includes(record.worldName.replace(/"/g, '').slice(1, 2))) {
                                        marketServers[marketServers.indexOf(record.worldName.replace(/"/g, '').slice(1, 2)) + 1]++;
                                    }
                                } else {
                                    if(marketServers.length < 5 && !marketServers.includes(record.worldName.replace(/"/g, '').slice(0, 1))) {
                                        marketServers.push(record.worldName.replace(/"/g, '').slice(0, 1));
                                        marketServers.push(1);
                                    } else if(marketServers.includes(record.worldName.replace(/"/g, '').slice(0, 1))) {
                                        marketServers[marketServers.indexOf(record.worldName.replace(/"/g, '').slice(0, 1)) + 1]++;
                                    }
                                }
                            }
                            // if(response[i].data.items[k].listings.length) marketPrice = Math.ceil(marketPrice / marketAmount);
                            // 如果 Universalis 数据库中丢失了物品在售信息，则直接使用历史平均价格作为市场价格参考
                            // if(marketPrice == 0) marketPrice = Math.ceil(response[i].data.items[k].averagePrice);
                            // 全部价格采用平均价
                            marketPrice = Math.ceil(response[i].data.items[k].averagePrice);
                            if(marketAmount > 999) marketAmount = '999+';
                            item[j].marketPrice = marketPrice;
                            item[j].marketAmount = marketAmount;
                            item[j].marketServers = marketServers;
                            // 添加造价信息
                            for(let l in CSVStore.recipe) {
                                let craftPrice = 0;
                                if(CSVStore.item[j].id == CSVStore.recipe[l].productID) {
                                    for(let m = 0; m < 8; m++) {
                                        if(CSVStore.recipe[l][`materialID${m + 1}`] <= 0) continue;
                                        for(let n in CSVStore.item) {
                                            if(CSVStore.item[n].id == CSVStore.recipe[l][`materialID${m + 1}`]) {
                                                if(CSVStore.item[n].marketPrice < CSVStore.item[n].shopPrice || !CSVStore.item[n].noCondition) {
                                                    craftPrice += Math.ceil(CSVStore.item[n].marketPrice * CSVStore.recipe[l][`materialAmount${m + 1}`] / CSVStore.recipe[l].productAmount);
                                                } else {
                                                    craftPrice += Math.ceil(CSVStore.item[n].shopPrice * CSVStore.recipe[l][`materialAmount${m + 1}`] / CSVStore.recipe[l].productAmount);
                                                }
                                                break;
                                            }
                                        }
                                    }
                                    item[j].craftPrice = craftPrice;
                                    break;
                                }
                            }
                            CSVStore.itemUpdate(item);
                            // 向CSVStore的leve添加性价比信息
                            for(let l in CSVStore.leve) {
                                if(CSVStore.item[j].id == CSVStore.leve[l].itemID) {
                                    let leve = deepCopy(CSVStore.leve);
                                    leve[l].craftPrice = CSVStore.item[j].craftPrice * CSVStore.leve[l].itemAmount;
                                    leve[l].costPerformance = CSVStore.leve[l].exp * (1 + CSVStore.leve[l].repeatLimit) / (CSVStore.item[j].craftPrice * CSVStore.leve[l].itemAmount);
                                    // 此处为了提升批发委托的性价比，除数没有加上理符可重复交付次数因素
                                    CSVStore.leveUpdate(leve);
                                    break;
                                }
                            }
                            break;
                        }
                    }
                }
            }
            i += 15;
            if(i < itemIDs.length) {
                sendMultipleRequest(itemIDs, i);
            } else {
                if(itemIDsRequestFailed.length != 0) {
                    console.log(`市场布告板数据请求完成，发现${itemIDsRequestFailed.length}个失败请求，即将发起第${retry + 1}次重试。`);
                    failedRequestRetry(itemIDsRequestFailed);
                } else {
                    console.log(CSVStore.item);
                    const timeEnd: number = new Date().valueOf();
                    const duration = (timeEnd - timeBegin) / 1000;
                    console.log(`市场布告板数据请求完成，没有发现失败的请求，共重试失败请求${retry}次，请求全程耗时${duration}秒。`);
                    CustomizationStore.marketboardRequestingUpdate(false);
                }
            }
        }));
    }

    sendMultipleRequest(itemIDsGrouped);
}