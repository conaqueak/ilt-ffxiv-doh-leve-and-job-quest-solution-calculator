import axios from 'axios';

import CSVStore from '../../store/csv';

import { usableItemID } from './usable';

const jobIDReference = ['刻木匠', '锻铁匠', '铸甲匠', '雕金匠', '制革匠', '裁衣匠', '炼金术士', '烹调师'];

const usableObject = [1000101, 1000105, 1000153, 1000681, 1000691, 1000821, 1000823, 1000947, 1000950, 1000956, 1000970, 1000997, 1001000, 1001001, 1001005, 1001009, 1001218, 1001219, 1001220, 1001276, 1001537, 1001539, 1001787, 1001788, 1001790, 1001791, 1001793, 1001794, 1001796, 1001798, 1001799, 1001801, 1001866, 1001868, 1002280, 1002299, 1002384, 1002385, 1002401, 1002402, 1003818, 1003888, 1003889, 1004093, 1004342, 1004343, 1004344, 1004345, 1004348, 1004349, 1004417, 1011208, 1011209, 1012498, 1012509, 1012518, 1012528, 1012538, 1012548, 1012558, 1012559, 1012560, 1012568, 1013686, 1013791, 1018997, 1018998, 1019002, 1019052, 1019811, 1020098, 1020107, 1020144, 1020161, 1020901, 1020903, 1020929, 1020940, 1020941, 1020947, 1020994, 1021047, 1021131, 1021158, 1021369, 1027847, 1027848, 1037263, 1037264, 2005898, 2005910];

function requestCSV(name: string) {
    return axios.get(`https://oss.coinaqrs.com/ffxiv/cold-lemon-tea-crafting-leve-and-job-quest-calculator-project/csv/${name}.csv`);
}

export default function sendRequest() {
    const timeBegin = new Date().valueOf();

    let csvItem: any, csvItemUICategory: any, csvRecipe: any, csvParamGrow: any, csvLeve: any, csvCraftLeve: any, csvQuest: any, csvQuestRequirement: any, csvGilShopInfo: any, csvLeveIssuer: any, csvENpcResident: any, csvLevel: any, csvPlaceName: any, csvTerritoryType: any;

    axios.all([requestCSV('Item'), requestCSV('ItemUICategory'), requestCSV('Recipe'), requestCSV('ParamGrow'), requestCSV('Leve'), requestCSV('CraftLeve'), requestCSV('Quest'), requestCSV('QuestRequirement'), requestCSV('GilShopInfo'), requestCSV('LeveIssuer'), requestCSV('ENpcResident'), requestCSV('Level'), requestCSV('PlaceName'), requestCSV('TerritoryType')])
    .then(axios.spread(function (resItem, resItemUICategory, resRecipe, resParamGrow, resLeve, resCraftLeve, resQuest, resQuestRequirement, resGilShopInfo, resLeveIssuer, resENpcResident, resLevel, resPlaceName, resTerritoryType) {
        // 接收和储存数据
        csvItem = resItem.data;
        csvItemUICategory = resItemUICategory.data;
        csvRecipe = resRecipe.data;
        csvParamGrow = resParamGrow.data;
        csvLeve = resLeve.data;
        csvCraftLeve = resCraftLeve.data;
        csvQuest = resQuest.data;
        csvQuestRequirement = resQuestRequirement.data;
        csvGilShopInfo = resGilShopInfo.data;
        csvLeveIssuer = resLeveIssuer.data;
        csvENpcResident = resENpcResident.data;
        csvLevel = resLevel.data;
        csvPlaceName = resPlaceName.data;
        csvTerritoryType = resTerritoryType.data;
        // 对数据进行格式化
        let processedArray;

        // Item.csv
        processedArray = new Array();
        csvItem = csvItem.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvItem.length - 1; i++){
            let row = csvItem[i].split(','); // 将一行数据分割为单项数据
            // if(row[10].replace(/"/g, '') == ''
            // || (Number(row[21]) > 999 && Number(row[21]) != 9999)
            // || row[23] == 'TRUE') continue; // 过滤无名称、拥有特殊堆叠上限、不可交易的物品
            if(!usableItemID.includes(Number(row[0]))) continue;
            let processedObject = new Object({
                id: Number(row[0]),
                name: row[10].replace(/"/g, ''),
                icon: Number(row[11]),
                level: Number(row[12]),
                uiCate: Number(row[16]),
                searchCate: Number(row[17]),
                sortCate: Number(row[19]),
                lastSortOrder: Number(row[20]),
                stackSize: Number(row[21]),
                untradable: row[23] == 'TRUE' ? true : false,
                shopPrice: Number(row[26]),
                marketPrice: 0,
                marketAmount: 0,
                marketServers: '',
                purchasable: false,
                noCondition: false
            });
            processedArray.push(processedObject);
        }
        csvItem = processedArray;

        // ItemUICategory.csv
        processedArray = new Array();
        csvItemUICategory = csvItemUICategory.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvItemUICategory.length - 1; i++){
            let row = csvItemUICategory[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[0]) == 0) continue; // 过滤无内容类别
            let processedObject = new Object({
                id: Number(row[0]),
                name: row[1].replace(/"/g, ''),
                majorOrder: Number(row[4]),
                minorOrder: Number(row[3])
            });
            processedArray.push(processedObject);
        }
        csvItemUICategory = processedArray;

        // Recipe.csv
        processedArray = new Array();
        let existedID = new Array();
        csvRecipe = csvRecipe.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvRecipe.length - 1; i++){
            let row = csvRecipe[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[4]) == 0 || existedID.includes(Number(row[4]))) continue; // 过滤没有成品、已存在相同成品配方的配方
            let processedObject = new Object({
                id: Number(row[0]),
                jobID: Number(row[2]),
                jobName: jobIDReference[Number(row[2])],
                productID: Number(row[4]),
                productAmount: Number(row[5]),
                materialID1: Number(row[6]),
                materialAmount1: Number(row[7]),
                materialID2: Number(row[8]),
                materialAmount2: Number(row[9]),
                materialID3: Number(row[10]),
                materialAmount3: Number(row[11]),
                materialID4: Number(row[12]),
                materialAmount4: Number(row[13]),
                materialID5: Number(row[14]),
                materialAmount5: Number(row[15]),
                materialID6: Number(row[16]),
                materialAmount6: Number(row[17]),
                materialID7: Number(row[22]),
                materialAmount7: Number(row[23]),
                materialID8: Number(row[24]),
                materialAmount8: Number(row[25])
            });
            existedID.push(Number(row[4])); // 记录当前配方的成品ID，并用于过滤具有相同成品的其他配方
            processedArray.push(processedObject);
        }
        csvRecipe = processedArray;

        // ParamGrow.csv
        processedArray = new Array();
        let lastLevelTotalExp = 0, lastLevelToNextExp = 0;
        csvParamGrow = csvParamGrow.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvParamGrow.length - 1; i++){
            let row = csvParamGrow[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[0]) < 1) continue; // 过滤0级
            if(Number(row[0]) > 90) break; // 跳过剩余无用数据，提前结束循环
            let processedObject = {
                level: Number(row[0]),
                toNextExp: Number(row[1]),
                questEXPScaler: Number(row[4]),
                questEXPModifier: Number(row[8])
            };
            let logReward = Number(row[0]) < 80 ? Math.floor(Number(row[1]) * 0.15) : Math.floor(processedArray[78].toNextExp * 0.15);
            Object.assign(processedObject, {
                totalExp: lastLevelTotalExp + lastLevelToNextExp,
                lastLevelTotalExp: lastLevelTotalExp,
                lastLevelToNextExp: lastLevelToNextExp,
                logReward: logReward
            });
            lastLevelTotalExp += lastLevelToNextExp;
            lastLevelToNextExp = processedObject.toNextExp;
            processedArray.push(processedObject);
        }
        csvParamGrow = processedArray;

        // Leve.csv
        processedArray = new Array();
        csvLeve = csvLeve.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvLeve.length - 1; i++){
            let row = csvLeve[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[16]) < 9 || Number(row[16]) > 16 || /^大规模/g.test(row[1])) continue; // 过滤非能工巧匠、大规模的理符
            let processedObject = new Object({
                title: row[1].replace(/"/g, ''),
                level: Number(row[7]),
                jobID: Number(row[16]) - 8,
                jobName: jobIDReference[Number(row[16]) - 9],
                id: Number(row[21]),
                exp: Number(row[25]),
                gil: Number(row[26]),
                vfx: Number(row[28]),
                levemete: Number(row[30]),
                costPerformance: 0,
                type: 'leve'
            });
            processedArray.push(processedObject);
        }
        csvLeve = processedArray;

        // CraftLeve.csv
        processedArray = new Array();
        csvCraftLeve = csvCraftLeve.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvCraftLeve.length - 1; i++){
            let row = csvCraftLeve[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[3]) > 2) continue; // 过滤可重复交纳次数超过2次的制作理符，即大规模制作理符
            let processedObject = new Object({
                id: Number(row[0]),
                repeatLimit: Number(row[3]),
                itemID: Number(row[4]),
                itemAmount: Number(row[5])
            });
            processedArray.push(processedObject);
        }
        csvCraftLeve = processedArray;

        // Quest.csv
        processedArray = new Array();
        csvQuest = csvQuest.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvQuest.length - 1; i++){
            let row = csvQuest[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[4]) < 9 || Number(row[4]) > 16) continue; // 过滤非能工巧匠的任务
            let processedObject = new Object({
                id: Number(row[0]),
                title: row[1].replace(/"/g, ''),
                jobID: Number(row[4] - 8),
                jobName: jobIDReference[Number(row[4]) - 9],
                level: Number(row[5]),
                issuerID: Number(row[40]),
                receiverID: Number(row[43]),
                expFactor: Number(row[1441]),
                gil: Number(row[1442]),
                type: 'jobQuest'
            });
            processedArray.push(processedObject);
        }
        csvQuest = processedArray;

        // QuestRequirement.csv
        processedArray = new Array();
        csvQuestRequirement = csvQuestRequirement.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvQuestRequirement.length - 1; i++){
            let row = csvQuestRequirement[i].split(','); // 将一行数据分割为单项数据
            let processedObject = new Object({
                id: Number(row[0]),
                title: row[1].replace(/"/g, ''),
                jobID: Number(row[2]),
                jobName: jobIDReference[Number(row[2]) - 1],
                level: Number(row[3]),
                itemID1: Number(row[4]),
                itemAmount1: Number(row[5]),
                itemHQ1: row[6] == 'TRUE' ? true : false,
                itemMateriaID1: Number(row[7]),
                itemID2: Number(row[8]),
                itemAmount2: Number(row[9]),
                itemHQ2: row[10] == 'TRUE' ? true : false,
                itemMateriaID2: Number(row[11]),
                itemID3: Number(row[12]),
                itemAmount3: Number(row[13]),
                itemHQ3: row[14] == 'TRUE' ? true : false,
                itemMateriaID3: Number(row[15]),
                itemID4: Number(row[16]),
                itemAmount4: Number(row[17]),
                itemHQ4: row[18] == 'TRUE' ? true : false,
                itemMateriaID4: Number(row[19])
            });
            processedArray.push(processedObject);
        }
        csvQuestRequirement = processedArray;

        // GilShopInfo.csv
        processedArray = new Array();
        csvGilShopInfo = csvGilShopInfo.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvGilShopInfo.length - 1; i++){
            let row = csvGilShopInfo[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[1]) == 0) continue; // 过滤无法从商店购买的物品
            let processedObject = new Object({
                itemID: Number(row[0]),
                purchasable: Number(row[1]) ? true : false,
                noCondition: Number(row[1]) == 2 ? true : false
            });
            processedArray.push(processedObject);
        }
        csvGilShopInfo = processedArray;

        // LeveIssuer.csv
        processedArray = new Array();
        csvLeveIssuer = csvLeveIssuer.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvLeveIssuer.length - 1; i++){
            let row = csvLeveIssuer[i].split(','); // 将一行数据分割为单项数据
            let processedObject = new Object({
                id: Number(row[4]),
                issuer: Number(row[5])
            });
            processedArray.push(processedObject);
        }
        csvLeveIssuer = processedArray;

        // ENpcResident.csv
        processedArray = new Array();
        csvENpcResident = csvENpcResident.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvENpcResident.length - 1; i++){
            let row = csvENpcResident[i].split(','); // 将一行数据分割为单项数据
            if(row[1].replace(/"/g, '') == '' || !usableObject.includes(Number(row[0]))) continue; // 过滤无名称的NPC
            let processedObject = new Object({
                id: Number(row[0]),
                name: row[1].replace(/"/g, '')
            });
            processedArray.push(processedObject);
        }
        csvENpcResident = processedArray;

        // Level.csv
        processedArray = new Array();
        csvLevel = csvLevel.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvLevel.length - 1; i++){
            let row = csvLevel[i].split(','); // 将一行数据分割为单项数据
            if(!usableObject.includes(Number(row[7]))) continue; // 过滤无用的部分
            let cityTerritoryTypeID = [128, 130, 132, 418, 628, 819, 962]; // 城区ID
            let mapSizeFactor = 1070; // 非城区地图坐标基数
            if(cityTerritoryTypeID.includes(Number(row[10]))) mapSizeFactor = 560; // 城区地图坐标基数
            let processedObject = new Object({
                id: Number(row[0]),
                x: (Math.round((Number(row[1]) + mapSizeFactor) / 50 * 10) / 10).toFixed(1),
                y: (Math.round((Number(row[2]) + mapSizeFactor) / 50 * 10) / 10).toFixed(1),
                z: (Math.round((Number(row[3]) + mapSizeFactor) / 50 * 10) / 10).toFixed(1),
                object: Number(row[7]),
                territoryType: Number(row[10])
            });
            processedArray.push(processedObject);
        }
        csvLevel = processedArray;

        // PlaceName.csv
        processedArray = new Array();
        csvPlaceName = csvPlaceName.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvPlaceName.length - 1; i++){
            let row = csvPlaceName[i].split(','); // 将一行数据分割为单项数据
            if(String(row[1]).replace(/"/g, '') == '') continue; // 过滤无名称的地方
            let processedObject = new Object({
                id: Number(row[0]),
                name: String(row[1]).replace(/"/g, '')
            });
            processedArray.push(processedObject);
        }
        csvPlaceName = processedArray;

        // TerritoryType.csv
        processedArray = new Array();
        csvTerritoryType = csvTerritoryType.split('\r\n'); // 将所有数据分割为单行数据
        for(let i = 3; i < csvTerritoryType.length - 1; i++){
            let row = csvTerritoryType[i].split(','); // 将一行数据分割为单项数据
            if(Number(row[6]) == 0) continue; // 过滤不存在的地方
            let processedObject = new Object({
                id: Number(row[0]),
                regionID: Number(row[4]),
                zoneID: Number(row[5]),
                placeID: Number(row[6])
            });
            processedArray.push(processedObject);
        }
        csvTerritoryType = processedArray;

        // 此部分循环用于收集可用到的ObjectID，即NPC实体ID，使用时取消注释即可
        // 同时需要记得注释掉csvLevel的条件过滤部分才能正确生效
        // let temp: any = [];
        // for(let i in csvLevel) {
        //     for(let j in csvLeve) {
        //         if(csvLevel[i].id == csvLeve[j].levemete) {
        //             if(temp.includes(csvLevel[i].object)) break;
        //             temp.push(csvLevel[i].object);
        //             break;
        //         }
        //     }
        //     for(let j in csvQuest) {
        //         if(csvLevel[i].object == csvQuest[j].issuerID) {
        //             if(temp.includes(csvLevel[i].object)) break;
        //             temp.push(csvLevel[i].object);
        //             break;
        //         }
        //     }
        //     for(let j in csvQuest) {
        //         if(csvLevel[i].object == csvQuest[j].receiverID) {
        //             if(temp.includes(csvLevel[i].object)) break;
        //             temp.push(csvLevel[i].object);
        //             break;
        //         }
        //     }
        //     for(let j in csvLeveIssuer) {
        //         if(csvLevel[i].id == csvLeveIssuer[j].issuer) {
        //             if(temp.includes(csvLevel[i].object)) break;
        //             temp.push(csvLevel[i].object);
        //             break;
        //         }
        //     }
        // }
        // temp.sort();
        // console.log('出现过的ObjectID：' + temp);

        // 对数据进行额外处理
        // csvItem
        for(let i in csvItem) {
            // 添加物品是否在商店出售、是否可以从商店无条件购买
            for(let j in csvGilShopInfo) {
                if(csvItem[i].id == csvGilShopInfo[j].itemID){
                    csvItem[i].purchasable = csvGilShopInfo[j].purchasable;
                    csvItem[i].noCondition = csvGilShopInfo[j].noCondition;
                    break;
                }
            }
            // 添加物品排序优先级
            for(let j in csvItemUICategory) {
                if(csvItem[i].uiCate == csvItemUICategory[j].id) {
                    csvItem[i].majorSortOrder = csvItemUICategory[j].majorOrder;
                    csvItem[i].minorSortOrder = csvItemUICategory[j].minorOrder;
                    break;
                }
            }
        }
        // csvLeve
        for(let i in csvLeve) {
            // 添加理符可重复交纳次数、交纳道具ID、交纳道具数量
            for(let j in csvCraftLeve) {
                if(csvLeve[i].id == csvCraftLeve[j].id) {
                    csvLeve[i].repeatLimit = csvCraftLeve[j].repeatLimit;
                    csvLeve[i].itemID = csvCraftLeve[j].itemID;
                    csvLeve[i].itemAmount = csvCraftLeve[j].itemAmount;
                }
            }
            // 添加物品名称、物品图标、物品商店售价
            for(let j in csvItem) {
                if(csvLeve[i].itemID == csvItem[j].id) {
                    csvLeve[i].itemName = csvItem[j].name;
                    csvLeve[i].itemIcon = csvItem[j].icon;
                    csvLeve[i].itemShopPrice = csvItem[j].shopPrice;
                }
            }
        }
        // csvQuest
        for(let i in csvQuest) {
            // 添加经验奖励
            for(let j in csvParamGrow) {
                if(csvQuest[i].level == csvParamGrow[j].level) {
                    csvQuest[i].exp = Math.floor(csvQuest[i].expFactor * csvParamGrow[j].questEXPModifier * (csvParamGrow[j].questEXPScaler / 100));
                    break;
                }
            }
            // 添加任务所需物品信息
            for(let j in csvQuestRequirement) {
                if(csvQuest[i].id == csvQuestRequirement[j].id) {
                    for(let k = 0; k < 4; k++) {
                        csvQuest[i][`itemID${k + 1}`] = csvQuestRequirement[j][`itemID${k + 1}`];
                        csvQuest[i][`itemAmount${k + 1}`] = csvQuestRequirement[j][`itemAmount${k + 1}`];
                        csvQuest[i][`itemHQ${k + 1}`] = csvQuestRequirement[j][`itemHQ${k + 1}`];
                        csvQuest[i][`itemMateriaID${k + 1}`] = csvQuestRequirement[j][`itemMateriaID${k + 1}`];
                    }
                    break;
                }
            }
            // 添加任务所需物品的其他信息
            for(let j = 0; j < 4; j++) {
                for(let k in csvItem) {
                    if(csvItem[k].id == csvQuest[i][`itemID${j + 1}`] && csvQuest[i][`itemID${j + 1}`] != 0) {
                        csvQuest[i][`itemName${j + 1}`] = csvItem[k].name;
                        csvQuest[i][`itemIcon${j + 1}`] = csvItem[k].icon;
                        csvQuest[i][`itemShopPrice${j + 1}`] = csvItem[k].shopPrice;
                        break;
                    }
                }
                for(let k in csvItem) {
                    if(csvItem[k].id == csvQuest[i][`itemMateriaID${j + 1}`] && csvQuest[i][`itemMateriaID${j + 1}`] > 1 ) {
                        csvQuest[i][`itemMateriaName${j + 1}`] = csvItem[k].name;
                        csvQuest[i][`itemMateriaIcon${j + 1}`] = csvItem[k].icon;
                        break;
                    }
                }
            }
        }
        // csvTerritoryType
        for(let i in csvTerritoryType) {
            // 添加地区、区域、地方的名字
            for(let j in csvPlaceName) {
                if(csvTerritoryType[i].regionID == csvPlaceName[j].id) {
                    csvTerritoryType[i].regionName = csvPlaceName[j].name;
                }
                if(csvTerritoryType[i].zoneID == csvPlaceName[j].id) {
                    csvTerritoryType[i].zoneName = csvPlaceName[j].name;
                }
                if(csvTerritoryType[i].placeID == csvPlaceName[j].id) {
                    csvTerritoryType[i].placeName = csvPlaceName[j].name;
                }
                // 如果所有的名字都添加完成，则不再继续寻找名字，提前退出循环
                if(csvTerritoryType[i].regionName && csvTerritoryType[i].zoneName && csvTerritoryType[i].placeName) break;
            }
        }

        // 需要在第一次进行额外处理之后再处理的数据
        // csvLeve
        const cityZoneIDs = [500, 504, 506, 512, 513, 516, 3744];
        for(let i in csvLeve) {
            // 添加接受任务地点的相关信息
            for(let j in csvLeveIssuer) {
                if(csvLeve[i].id == csvLeveIssuer[j].id) {
                    for(let k in csvLevel) {
                        if(csvLeveIssuer[j].issuer == csvLevel[k].id) {
                            csvLeve[i].issuerX = csvLevel[k].x;
                            csvLeve[i].issuerY = csvLevel[k].z;
                            for(let l in csvENpcResident) {
                                if(csvLevel[k].object == csvENpcResident[l].id) {
                                    csvLeve[i].issuerName = csvENpcResident[l].name;
                                    break;
                                }
                            }
                            for(let l in csvTerritoryType) {
                                if(csvLevel[k].territoryType == csvTerritoryType[l].id) {
                                    csvLeve[i].issuerRegion = csvTerritoryType[l].regionName;
                                    csvLeve[i].issuerZone = csvTerritoryType[l].zoneName;
                                    csvLeve[i].issuerPlace = csvTerritoryType[l].placeName;
                                    if(cityZoneIDs.includes(csvTerritoryType[l].zoneID)) {
                                        csvLeve[i].issuerInCity = true;
                                    } else {
                                        csvLeve[i].issuerInCity = false;
                                    }
                                    switch(csvTerritoryType[l].zoneID) {
                                        case 500: csvLeve[i].issuerAreaIcon = 60881; break;
                                        case 504: csvLeve[i].issuerAreaIcon = 60883; break;
                                        case 506: csvLeve[i].issuerAreaIcon = 60882; break;
                                        case 512: csvLeve[i].issuerAreaIcon = 60884; break;
                                        case 513: csvLeve[i].issuerAreaIcon = 60885; break;
                                        case 516: csvLeve[i].issuerAreaIcon = 60886; break;
                                        case 3744: csvLeve[i].issuerAreaIcon = 60887; break;
                                        default: csvLeve[i].issuerAreaIcon = 60453;
                                    }
                                    break;
                                }
                            }
                            break;
                        }
                    }
                    break;
                }
            }
            // 添加完成任务地点的相关信息
            for(let j in csvLevel) {
                if(csvLeve[i].levemete == csvLevel[j].id) {
                    csvLeve[i].receiverX = csvLevel[j].x;
                    csvLeve[i].receiverY = csvLevel[j].z;
                    for(let k in csvENpcResident) {
                        if(csvLevel[j].object == csvENpcResident[k].id) {
                            csvLeve[i].receiverName = csvENpcResident[k].name;
                            break;
                        }
                    }
                    for(let k in csvTerritoryType) {
                        if(csvLevel[j].territoryType == csvTerritoryType[k].id) {
                            csvLeve[i].receiverRegion = csvTerritoryType[k].regionName;
                            csvLeve[i].receiverZone = csvTerritoryType[k].zoneName;
                            csvLeve[i].receiverPlace = csvTerritoryType[k].placeName;
                            if(cityZoneIDs.includes(csvTerritoryType[k].zoneID)) {
                                csvLeve[i].receiverInCity = true;
                            } else {
                                csvLeve[i].receiverInCity = false;
                            }
                            switch(csvTerritoryType[k].zoneID) {
                                case 500: csvLeve[i].receiverAreaIcon = 60881; break;
                                case 504: csvLeve[i].receiverAreaIcon = 60883; break;
                                case 506: csvLeve[i].receiverAreaIcon = 60882; break;
                                case 512: csvLeve[i].receiverAreaIcon = 60884; break;
                                case 513: csvLeve[i].receiverAreaIcon = 60885; break;
                                case 516: csvLeve[i].receiverAreaIcon = 60886; break;
                                case 3744: csvLeve[i].receiverAreaIcon = 60887; break;
                                default: csvLeve[i].receiverAreaIcon = 60453;
                            }
                            break;
                        }
                    }
                    break;
                }
            }
        }
        // csvQuest
        for(let i in csvQuest) {
            // 添加接受任务地点的相关信息
            for(let j in csvLevel) {
                if(csvQuest[i].issuerID == csvLevel[j].object) {
                    csvQuest[i].issuerX = csvLevel[j].x;
                    csvQuest[i].issuerY = csvLevel[j].z;
                    for(let k in csvENpcResident) {
                        if(csvLevel[j].object == csvENpcResident[k].id) {
                            csvQuest[i].issuerName = csvENpcResident[k].name;
                            break;
                        }
                    }
                    for(let k in csvTerritoryType) {
                        if(csvLevel[j].territoryType == csvTerritoryType[k].id) {
                            csvQuest[i].issuerRegion = csvTerritoryType[k].regionName;
                            csvQuest[i].issuerZone = csvTerritoryType[k].zoneName;
                            csvQuest[i].issuerPlace = csvTerritoryType[k].placeName;
                            switch(csvTerritoryType[k].zoneID) {
                                case 500: csvQuest[i].issuerAreaIcon = 60881; break;
                                case 504: csvQuest[i].issuerAreaIcon = 60883; break;
                                case 506: csvQuest[i].issuerAreaIcon = 60882; break;
                                case 512: csvQuest[i].issuerAreaIcon = 60884; break;
                                case 513: csvQuest[i].issuerAreaIcon = 60885; break;
                                case 516: csvQuest[i].issuerAreaIcon = 60886; break;
                                case 3744: csvQuest[i].issuerAreaIcon = 60887; break;
                                default: csvQuest[i].issuerAreaIcon = 60453;
                            }
                            break;
                        }
                    }
                    break;
                }
            }
            // 添加完成任务地点的相关信息
            for(let j in csvLevel) {
                if(csvQuest[i].receiverID == csvLevel[j].object) {
                    csvQuest[i].receiverX = csvLevel[j].x;
                    csvQuest[i].receiverY = csvLevel[j].z;
                    for(let k in csvENpcResident) {
                        if(csvLevel[j].object == csvENpcResident[k].id) {
                            csvQuest[i].receiverName = csvENpcResident[k].name;
                            break;
                        }
                    }
                    for(let k in csvTerritoryType) {
                        if(csvLevel[j].territoryType == csvTerritoryType[k].id) {
                            csvQuest[i].receiverRegion = csvTerritoryType[k].regionName;
                            csvQuest[i].receiverZone = csvTerritoryType[k].zoneName;
                            csvQuest[i].receiverPlace = csvTerritoryType[k].placeName;
                            switch(csvTerritoryType[k].zoneID) {
                                case 500: csvQuest[i].receiverAreaIcon = 60881; break;
                                case 504: csvQuest[i].receiverAreaIcon = 60883; break;
                                case 506: csvQuest[i].receiverAreaIcon = 60882; break;
                                case 512: csvQuest[i].receiverAreaIcon = 60884; break;
                                case 513: csvQuest[i].receiverAreaIcon = 60885; break;
                                case 516: csvQuest[i].receiverAreaIcon = 60886; break;
                                case 3744: csvQuest[i].receiverAreaIcon = 60887; break;
                                default: csvQuest[i].receiverAreaIcon = 60453;
                            }
                            break;
                        }
                    }
                    break;
                }
            }
        }

        // console.log('csvItem:', csvItem);
        // console.log('csvItemUICategory:', csvItemUICategory);
        // console.log('csvRecipe:', csvRecipe);
        // console.log('csvParamGrow:', csvParamGrow);
        // console.log('csvLeve:', csvLeve);
        // console.log('csvCraftLeve:', csvCraftLeve);
        // console.log('csvQuest:', csvQuest);
        // console.log('csvQuestRequirement:', csvQuestRequirement);
        // console.log('csvGilShopInfo:', csvGilShopInfo);
        // console.log('csvLeveIssuer:', csvLeveIssuer);
        // console.log('csvENpcResident:', csvENpcResident);
        // console.log('csvLevel:', csvLevel);
        // console.log('csvPlaceName:', csvPlaceName);
        // console.log('csvTerritoryType:', csvTerritoryType);

        CSVStore.itemUpdate(csvItem);
        CSVStore.itemUICategoryUpdate(csvItemUICategory);
        CSVStore.recipeUpdate(csvRecipe);
        CSVStore.paramGrowUpdate(csvParamGrow);
        CSVStore.leveUpdate(csvLeve);
        CSVStore.craftLeveUpdate(csvCraftLeve);
        CSVStore.questUpdate(csvQuest);
        CSVStore.questRequirementUpdate(csvQuestRequirement);
        CSVStore.gilShopInfoUpdate(csvGilShopInfo);
        CSVStore.leveIssuerUpdate(csvLeveIssuer);
        CSVStore.eNpcResidentUpdate(csvENpcResident);
        CSVStore.levelUpdate(csvLevel);
        CSVStore.placeNameUpdate(csvPlaceName);
        CSVStore.territoryTypeUpdate(csvTerritoryType);

        const timeEnd = new Date().valueOf();
        const duration = (timeEnd - timeBegin) / 1000;
        // console.log(`加载耗时：${duration}秒`);
    }));
}