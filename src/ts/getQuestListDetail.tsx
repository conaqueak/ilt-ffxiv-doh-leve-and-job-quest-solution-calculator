import { saveAs } from 'file-saver';

import CSVStore from '../store/csv';

import deepCopy from '../utils/deepCopy';
import { turnNestedArrayToSingleArray } from '../utils/arrayExtension';

function getStorageSpace(id: number, amount: number): any {
    for(let i in CSVStore.item) {
        if(id == CSVStore.item[i].id) {
            return Math.ceil(amount / CSVStore.item[i].stackSize);
        }
    }
    console.warn(`[getStorageSpace()] 未能在Item.csv中找到物品ID为 ${id} 的信息！`);
}

function recipeExistenceCheck(id: number) {
    for(let i in CSVStore.recipe) {
        if(id == CSVStore.recipe[i].productID) {
            return true;
        }
    }
    return false;
}

function getCraftTimes(id: number, amount: number = 1): any {
    for(let i in CSVStore.recipe) {
        if(id == CSVStore.recipe[i].productID) {
            return Math.ceil(amount / CSVStore.recipe[i].productAmount);
        }
    }
}

function getOverflowAmount(id: number, amount: number = 1): any {
    for(let i in CSVStore.recipe) {
        if(id == CSVStore.recipe[i].productID) {
            const craftTimes = amount / CSVStore.recipe[i].productAmount;
            if(craftTimes % 1 == 0) {
                return 0;
            } else if(craftTimes > 1) {
                return Math.ceil(craftTimes) * CSVStore.recipe[i].productAmount - amount;
            } else {
                return CSVStore.recipe[i].productAmount - amount;
            }
        }
    }
}

function combineSameObjectInList(list: any) {
    for(let i = 0; i < list.length; i++) {
        for(let j = i + 1; j < list.length; j++) {
            if(list[i].id == list[j].id && list[i].hq == list[j].hq) {
                list[i].amount += list[j].amount;
                list[i].calculateAmount = list[i].amount;
                list.splice(j, 1);
                j--;
            }
        }
    }
    return list;
}

function addItemObjectIntoItemList(object: any, list: any) {
    let objectCopy = deepCopy(object);
    let listCopy = deepCopy(list);
    if(listCopy.length == 0) {
        listCopy.push(objectCopy);
    } else {
        for(let i in listCopy) {
            if(listCopy[i].id == objectCopy.id && listCopy[i].hq == objectCopy.hq) {
                listCopy[i].amount += objectCopy.amount;
                listCopy[i].calculateAmount = listCopy[i].amount;
                break;
            } else if(Number(i) == listCopy.length - 1) {
                listCopy.push(objectCopy);
            }
        }
    }
    return listCopy;
}

function addItemListIntoItemList(source: any, target: any) {
    let targetCopy = deepCopy(target);
    targetCopy = target.concat(source);
    targetCopy = turnNestedArrayToSingleArray(targetCopy);
    targetCopy = combineSameObjectInList(targetCopy);
    return targetCopy;
}

function getDirectMaterialList(id: number, amount: number = 1, hq: boolean = false) {
    let materialList: any = [];
    
    // 搜索该物品是否存在配方
    for(let i in CSVStore.recipe) {
        // 找到该物品的配发
        if(id == CSVStore.recipe[i].productID) {
            // 遍历配方中的所有材料
            for(let j = 1; j < 9; j++) {
                // 跳过不存在的材料
                if(CSVStore.recipe[i][`materialID${j}`] <= 0) continue;
                let materialObject = new Object({
                    id: CSVStore.recipe[i][`materialID${j}`],
                    amount: CSVStore.recipe[i][`materialAmount${j}`] * getCraftTimes(id, amount),
                    calculateAmount: CSVStore.recipe[i][`materialAmount${j}`] * getCraftTimes(id, amount),
                    hq: false
                });
                materialList = addItemObjectIntoItemList(materialObject, materialList);
            }
            break;
        }
    }

    // 获取当前物品溢出数量
    const overflowAmount = getOverflowAmount(id, amount);
    const overflowObject: any = new Object({
        id: id,
        amount: overflowAmount ? overflowAmount : 0,
        hq: hq
    });

    return {
        materialList: materialList,
        overflowObject: overflowObject
    };
}

function getBasicMaterialList(id: number, amount: number = 1, hq: boolean = false, overflowList: any = []) {
    let materialList: any = [];
    let overflowListCopy = deepCopy(overflowList);

    // 开始检查之前先在溢出材料列表中寻找有没有可以直接使用的溢出材料
    for(let i in overflowListCopy) {
        if(id == overflowListCopy[i].id && hq == overflowListCopy[i].hq) {
            if(amount > overflowListCopy[i].amount) {
                amount -= overflowListCopy[i].amount;
                overflowListCopy.splice(i, 1);
            } else if(amount < overflowListCopy[i].amount) {
                overflowListCopy[i].amount -= amount;
                amount = 0;
            } else {
                amount = 0;
                overflowListCopy.splice(i, 1);
            }
            break;
        }
    }

    // 在从溢出材料列表中过滤后依旧需要进行制作，则进入
    if(amount > 0) {
        // 获取该物品的直接材料列表
        const materialObject = getDirectMaterialList(id, amount, hq);

        // 检查该物品是否存在配方
        if(recipeExistenceCheck(id)) {
            // 如果存在，则再检查其每一个直接材料是否存在配方
            for(let i in materialObject.materialList) {
                // 如果存在，则检查其直接材料更深层的配方
                if(recipeExistenceCheck(materialObject.materialList[i].id)) {
                    const list = getBasicMaterialList(materialObject.materialList[i].id, materialObject.materialList[i].calculateAmount, materialObject.materialList[i].hq, overflowListCopy);
                    materialList = addItemListIntoItemList(list.materialList, materialList);
                    overflowListCopy = list.overflowList;
                // 如果不存在，则将该材料原样加入材料列表
                } else {
                    materialList = addItemObjectIntoItemList(materialObject.materialList[i], materialList);
                }
            }
        } else {
            // 如果不存在，则直接将该物品作为基础材料装入列表
            const materialObject = new Object({
                id: id,
                amount: amount,
                calculateAmount: amount,
                hq: hq
            });
            materialList = addItemObjectIntoItemList(materialObject, materialList);
        }

        // 检查当前物品是否会产生溢出
        if(materialObject.overflowObject.amount > 0) {
            overflowListCopy = addItemObjectIntoItemList(materialObject.overflowObject, overflowListCopy);
        }
    }

    return {
        materialList: materialList,
        overflowList: overflowListCopy
    }
}

export default function getQuestListDetail(questList: any[]) {
    let itemList: any = [];

    let directMaterialList: any = [];
    let basicMaterialList: any = [];

    let overflowProductList: any = [];
    let overflowMaterialList: any = [];

    let itemStorageSpace = 0;
    let directMaterialStorageSpace = 0;
    let basicMaterialStorageSpace = 0;

    let prepareTimeEstimate = 0;
    let craftTimeEstimate = 0;
    
    // 将questList中的物品填入itemList
    for(let i in questList) {
        if(questList[i].type == 'leve') {
            const itemObject = new Object({
                id: questList[i].itemID,
                amount: questList[i].itemAmount * (1 + questList[i].repeatTimes),
                calculateAmount: questList[i].itemAmount * (1 + questList[i].repeatTimes),
                hq: questList[i].itemHQ
            });
            itemList = addItemObjectIntoItemList(itemObject, itemList);
        } else {
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemID${j}`] == 0) break;
                const itemObject = new Object({
                    id: questList[i][`itemID${j}`],
                    amount: questList[i][`itemAmount${j}`],
                    calculateAmount: questList[i][`itemAmount${j}`],
                    hq: questList[i][`itemHQ${j}`]
                });
                itemList = addItemObjectIntoItemList(itemObject, itemList);
            }
        }
    }

    // 计算直接材料列表
    for(let i in itemList) {
        // 获取直接材料列表及其溢出材料列表
        const list = getDirectMaterialList(itemList[i].id, itemList[i].calculateAmount, itemList[i].hq);
        // 填装直接材料列表
        directMaterialList = addItemListIntoItemList(list.materialList, directMaterialList);
        // 如果产生溢出
        if(list.overflowObject.amount > 0) {
            // 填装直接材料列表的溢出材料列表
            overflowProductList = addItemObjectIntoItemList(list.overflowObject, overflowProductList);
        }
    }

    // 计算基础材料列表
    for(let i in directMaterialList) {
        // 获取基础材料列表及其溢出材料列表
        const list = getBasicMaterialList(directMaterialList[i].id, directMaterialList[i].calculateAmount, directMaterialList[i].hq, overflowMaterialList);
        // 填装基础材料列表
        basicMaterialList = addItemListIntoItemList(list.materialList, basicMaterialList);
        // 填装基础材料列表的溢出材料列表
        overflowMaterialList = list.overflowList;
    }

    // 计算占用储存空间
    for(let i in itemList) {
        itemStorageSpace += getStorageSpace(itemList[i].id, itemList[i].amount);
    }
    for(let i in directMaterialList) {
        directMaterialStorageSpace += getStorageSpace(directMaterialList[i].id, directMaterialList[i].amount);
    }
    for(let i in basicMaterialList) {
        basicMaterialStorageSpace += getStorageSpace(basicMaterialList[i].id, basicMaterialList[i].amount);
    }

    // 计算完整流程时间
    prepareTimeEstimate += directMaterialList.length * 50;
    for(let i in questList) {
        if(questList[i].type == 'leve') {
            const craftTimes = getCraftTimes(questList[i].itemID, questList[i].itemAmount * (1 + questList[i].repeatTimes));
            if(questList[i].level < 80) {
                craftTimeEstimate += 20 * craftTimes;
            } else {
                craftTimeEstimate += 40 * craftTimes;
            }
        } else {
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemID${j}`] == 0) break;
                const craftTimes = getCraftTimes(questList[i][`itemID${j}`], questList[i][`itemAmount${j}`]);
                craftTimeEstimate += 20 * craftTimes;
            }
        }
    }

    // 计算建议零售价格
    const craftPriceAbove80PerUnit = 4500;
    const craftPriceUnderInclude80PerUnit = 3500;
    const collectPricePerUnit = 3000;
    const materialPricePower = 1.5;
    const storagePricePerUnit = 5000;
    let craftPrice = 0, collectPrice = 0, directMaterialPrice = 0, basicMaterialPrice = 0, directMaterialPoweredPrice = 0, basicMaterialPoweredPrice = 0, storagePrice = 0;
    let totalPrice = 0;
    // 成品制作费用
    for(let i in questList) {
        if(questList[i].type == 'leve') {
            const craftTimes = getCraftTimes(questList[i].itemID, questList[i].itemAmount * (1 + questList[i].repeatTimes));
            if(questList[i].level < 80) {
                craftPrice += craftPriceUnderInclude80PerUnit * craftTimes;
            } else {
                craftPrice += craftPriceAbove80PerUnit * craftTimes;
            }
        } else {
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemID${j}`] == 0) break;
                const craftTimes = getCraftTimes(questList[i][`itemID${j}`], questList[i][`itemAmount${j}`]);
                craftPrice += craftPriceUnderInclude80PerUnit * craftTimes;
            }
        }
    }
    // 材料收集费用
    collectPrice = collectPricePerUnit * directMaterialList.length;
    // 材料成本费用
    for(let i in directMaterialList) {
        for(let j in CSVStore.item) {
            if(directMaterialList[i].id == CSVStore.item[j].id) {
                if(CSVStore.item[j].marketPrice < CSVStore.item[j].shopPrice || !CSVStore.item[j].purchasable) {
                    directMaterialPrice += CSVStore.item[j].marketPrice * directMaterialList[i].calculateAmount;
                } else {
                    directMaterialPrice += CSVStore.item[j].shopPrice * directMaterialList[i].calculateAmount;
                }
                break;
            }
        }
    }
    for(let i in basicMaterialList) {
        for(let j in CSVStore.item) {
            if(basicMaterialList[i].id == CSVStore.item[j].id) {
                if(CSVStore.item[j].marketPrice < CSVStore.item[j].shopPrice || !CSVStore.item[j].purchasable) {
                    basicMaterialPrice += CSVStore.item[j].marketPrice * basicMaterialList[i].calculateAmount;
                } else {
                    basicMaterialPrice += CSVStore.item[j].shopPrice * basicMaterialList[i].calculateAmount;
                }
                break;
            }
        }
    }
    directMaterialPoweredPrice = Math.ceil(directMaterialPrice * materialPricePower);
    basicMaterialPoweredPrice = Math.ceil(basicMaterialPrice * materialPricePower);
    // 储存空间费用
    storagePrice = itemStorageSpace * storagePricePerUnit;
    // 总价格
    totalPrice = craftPrice + collectPrice + directMaterialPoweredPrice + storagePrice;

    // console.log('itemList:', itemList);
    // console.log('directMaterialList:', directMaterialList);
    // console.log('basicMaterialList:', basicMaterialList);
    // console.log('overflowProductList:', overflowProductList);
    // console.log('overflowMaterialList:', overflowMaterialList);

    return {
        itemList: itemList,
        directMaterialList: directMaterialList,
        basicMaterialList: basicMaterialList,
        overflowProductList: overflowProductList,
        overflowMaterialList: overflowMaterialList,
        itemStorageSpace: itemStorageSpace,
        directMaterialStorageSpace: directMaterialStorageSpace,
        basicMaterialStorageSpace: basicMaterialStorageSpace,
        prepareTimeEstimate: prepareTimeEstimate,
        craftTimeEstimate: craftTimeEstimate,
        directMaterialPrice: directMaterialPrice,
        basicMaterialPrice: basicMaterialPrice,
        price: totalPrice
    }
}

export function getDirectMaterialListByItemList(itemList: any): any {
    let materialList: any = [];
    
    for(let i in itemList) {
        materialList.push(getDirectMaterialList(itemList[i].id, itemList[i].calculateAmount, itemList[i].hq).materialList)
    }
    materialList = turnNestedArrayToSingleArray(materialList);
    materialList = combineSameObjectInList(materialList);

    return materialList;
}

export function getBasicMaterialListByItemList(itemList: any): any {
    let materialList: any = [];
    
    for(let i in itemList) {
        materialList.push(getBasicMaterialList(itemList[i].id, itemList[i].calculateAmount, itemList[i].hq).materialList)
    }
    materialList = turnNestedArrayToSingleArray(materialList);
    materialList = combineSameObjectInList(materialList);

    return materialList;
}

// 获取所有物品ID时使用
export function getAllItemID() {
    let list: any = [];

    for(let i in CSVStore.leve) {
        if(!list.includes(CSVStore.leve[i].itemID)) {
            list.push(CSVStore.leve[i].itemID);
            if(recipeExistenceCheck(CSVStore.leve[i].itemID)) {
                const directMaterialList = getDirectMaterialList(CSVStore.leve[i].itemID).materialList;
                const basicMaterialList = getBasicMaterialList(CSVStore.leve[i].itemID).materialList;
                for(let j in directMaterialList) {
                    if(!list.includes(directMaterialList[j].id)) {
                        list.push(directMaterialList[j].id);
                    }
                }
                for(let j in basicMaterialList) {
                    if(!list.includes(basicMaterialList[j].id)) {
                        list.push(basicMaterialList[j].id);
                    }
                }
            }
        }
    }
    
    for(let i in CSVStore.quest) {
        for(let j = 1; j < 5; j++) {
            if(CSVStore.quest[i][`itemID${j}`] == 0) break;
            if(!list.includes(CSVStore.quest[i][`itemID${j}`])) {
                list.push(CSVStore.quest[i][`itemID${j}`]);
                if(recipeExistenceCheck(CSVStore.quest[i][`itemID${j}`])) {
                    const directMaterialList = getDirectMaterialList(CSVStore.quest[i][`itemID${j}`]).materialList;
                    const basicMaterialList = getBasicMaterialList(CSVStore.quest[i][`itemID${j}`]).materialList;
                    for(let k in directMaterialList) {
                        if(!list.includes(directMaterialList[k].id)) {
                            list.push(directMaterialList[k].id);
                        }
                    }
                    for(let k in basicMaterialList) {
                        if(!list.includes(basicMaterialList[k].id)) {
                            list.push(basicMaterialList[k].id);
                        }
                    }
                }
            }
            if(!list.includes(CSVStore.quest[i][`itemMateriaID${j}`])) {
                list.push(CSVStore.quest[i][`itemMateriaID${j}`]);
            }
        }
    }

    function sort(list: any){
        for(let i = 0; i < list.length; i++){
            for(let j = 0; j < list.length - 1 - i; j++){
                if(list[j] > list[j + 1]){
                    let temp = list[j + 1];
                    list[j + 1] = list[j];
                    list[j] = temp;
                }
            }
        }
    }

    sort(list);
    console.log(list);

    // 使用说明：
    // 先在 operations.tsx 中启用 getAllItemID() 的执行
    // 然后将 csv.tsx 中的过滤掉无用物品的筛选停用
    // 最后打开网页，从控制台中获取ID
}

export function getItemListByQuestList(questList: any[]) {
    let itemList: any = [];

    for(let i in questList) {
        if(questList[i].type == 'leve') {
            const itemObject = new Object({
                id: questList[i].itemID,
                amount: questList[i].itemAmount * (1 + questList[i].repeatTimes),
                calculateAmount: questList[i].itemAmount * (1 + questList[i].repeatTimes),
                hq: questList[i].itemHQ
            });
            itemList = addItemObjectIntoItemList(itemObject, itemList);
        } else {
            for(let j = 1; j < 5; j++) {
                if(questList[i][`itemID${j}`] == 0) break;
                const itemObject = new Object({
                    id: questList[i][`itemID${j}`],
                    amount: questList[i][`itemAmount${j}`],
                    calculateAmount: questList[i][`itemAmount${j}`],
                    hq: questList[i][`itemHQ${j}`]
                });
                itemList = addItemObjectIntoItemList(itemObject, itemList);
            }
        }
    }

    return itemList;
}

export function getDirectMaterialListByQuestList(questList: any[]) {
    let itemList = getItemListByQuestList(questList);
    let materialList: any = [];

    for(let i in itemList) {
        // 获取直接材料列表及其溢出材料列表
        const list = getDirectMaterialList(itemList[i].id, itemList[i].calculateAmount, itemList[i].hq);
        // 填装直接材料列表
        materialList = addItemListIntoItemList(list.materialList, materialList);
    }

    return materialList;
}

export function getBasicMaterialListByQuestList(questList: any[]) {
    let itemList = getItemListByQuestList(questList);
    let directMaterialList = getDirectMaterialListByQuestList(itemList);
    let materialList: any = [];

    for(let i in directMaterialList) {
        // 获取基础材料列表及其溢出材料列表
        const list = getBasicMaterialList(directMaterialList[i].id, directMaterialList[i].calculateAmount, directMaterialList[i].hq);
        // 填装基础材料列表
        materialList = addItemListIntoItemList(list.materialList, materialList);
    }

    return materialList;
}

// 导出物品清单为Lisbeth订单
// export function exportLisbethOrder() {
//     const dataSet = ScheduleStore.scheduleProductList;
//     let result = [];
//     for(let i = 0; i < dataSet.length; i++) {
//         const object = {
//             Id: i + 1,
//             Item: dataSet[i].id,
//             Amount: dataSet[i].amount,
//             Enabled: true,
//             Type: ScheduleStore.scheduleJobEnglishName,
//             QuickSynth: dataSet[i].hq ? false : true
//         }
//         result.push(JSON.stringify(object));
//     }
//     var blob = new Blob([`[${result.join(',')}]`], {type: "text/plain;charset=utf-8"});
//     saveAs(blob, `[凍檸茶理符计算器] Lisbeth订单：${ScheduleStore.jobName}.json`);
// }