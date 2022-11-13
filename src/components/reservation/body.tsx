import * as React from 'react';
import { observer } from 'mobx-react';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import CSVStore from '../../store/csv';
import ScheduleStore from '../../store/schedule';
import ReservationStore from '../../store/reservation';

function getItemData(id: number): any {
    for(let i in CSVStore.item) {
        if(id == CSVStore.item[i].id) {
            return {
                name: CSVStore.item[i].name,
                icon: CSVStore.item[i].icon,
                shopPrice: CSVStore.item[i].shopPrice,
                purchasable: CSVStore.item[i].purchasable,
                noCondition: CSVStore.item[i].noCondition,
                marketServers: CSVStore.item[i].marketServers,
                marketPrice: CSVStore.item[i].marketPrice,
                marketAmount: CSVStore.item[i].marketAmount
            };
        }
    }
}

function getItemSortOrder(id: number): any {
    for(let i in CSVStore.item) {
        if(id == CSVStore.item[i].id) {
            return {
                uiCate: CSVStore.item[i].uiCate,
                majorSortOrder: CSVStore.item[i].majorSortOrder,
                minorSortOrder: CSVStore.item[i].minorSortOrder,
                lastSortOrder: CSVStore.item[i].lastSortOrder
            }
        }
    }
}

function sortItemListWithoutDeepCopy(list: any) {
    let listCopy = list;
    for(let i = 0; i < listCopy.length; i++) {
        for(let j = 0; j < listCopy.length - 1 - i; j++) {
            const currentOrder = getItemSortOrder(listCopy[j].id);
            const nextOrder = getItemSortOrder(listCopy[j + 1].id);
            if(currentOrder.majorSortOrder > nextOrder.majorSortOrder) {
                const middleStorage = listCopy[j + 1];
                listCopy[j + 1] = listCopy[j];
                listCopy[j] = middleStorage;
            } else if(currentOrder.majorSortOrder == nextOrder.majorSortOrder && currentOrder.minorSortOrder > nextOrder.minorSortOrder) {
                const middleStorage = listCopy[j + 1];
                listCopy[j + 1] = listCopy[j];
                listCopy[j] = middleStorage;
            } else if(currentOrder.minorSortOrder == nextOrder.minorSortOrder && currentOrder.lastSortOrder > nextOrder.lastSortOrder) {
                const middleStorage = listCopy[j + 1];
                listCopy[j + 1] = listCopy[j];
                listCopy[j] = middleStorage;
            } else if(currentOrder.lastSortOrder == nextOrder.lastSortOrder && listCopy[j].id > listCopy[j + 1].id) {
                const middleStorage = listCopy[j + 1];
                listCopy[j + 1] = listCopy[j];
                listCopy[j] = middleStorage;
            } else if(listCopy[j].id == listCopy[j + 1].id && listCopy[j + 1].hq) {
                const middleStorage = listCopy[j + 1];
                listCopy[j + 1] = listCopy[j];
                listCopy[j] = middleStorage;
            }
        }
    }
    return listCopy;
}

function productTableBoxChecked(event: any, item: any): any {
    if(event.target.checked) {
        item.calculateAmount = 0;
    } else {
        item.calculateAmount = item.amount;
    }
    ReservationStore.currentJobDirectMaterialListUpdate();
    ReservationStore.currentJobBasicMaterialListUpdate();
    let checkboxList: any = document.getElementById('reservationDirectMaterialTable')?.getElementsByTagName('input');
    for(let i = 0; i < checkboxList.length; i++) {
        if(checkboxList.item(i).checked) {
            checkboxList.item(i).checked = false;
        }
    }
    checkboxList = document.getElementById('reservationBasicMaterialTable')?.getElementsByTagName('input');
    for(let i = 0; i < checkboxList.length; i++) {
        if(checkboxList.item(i).checked) {
            checkboxList.item(i).checked = false;
        }
    }
}

function directMaterialTableBoxChecked(event: any, item: any): any {
    if(event.target.checked) {
        item.calculateAmount = 0;
    } else {
        item.calculateAmount = item.amount;
    }
    ReservationStore.currentJobBasicMaterialListUpdate();
    let checkboxList: any = document.getElementById('reservationBasicMaterialTable')?.getElementsByTagName('input');
    for(let i = 0; i < checkboxList.length; i++) {
        if(checkboxList.item(i).checked) {
            checkboxList.item(i).checked = false;
        }
    }
}

export function generateProductTable() {
    // 如果此时还没有生成任务数据，则先暂时不进行渲染
    if(ReservationStore.allJobDirectMaterialList == undefined && ReservationStore.currentJobProductList == undefined) return;

    let itemList = ReservationStore.currentJobProductList;
    let headStructure = [];
    let bodyStructure = [];
    let finalStructure = [];

    headStructure.push(
        <tr>
            <th>[{itemList.length}] 计划制品</th>
        </tr>
    );

    for(let i = 0; i < itemList.length; i++) {
        let currentStructure = [];

        const itemData = getItemData(itemList[i].id);
        const itemName = itemData.name;
        const itemIcon = itemData.icon;
        const itemShopPrice = itemData.shopPrice;
        const itemPurchasable = itemData.purchasable;
        const itemNoCondition = itemData.noCondition;
        const itemMarketServers = itemData.marketServers;
        const itemMarketPrice = itemData.marketPrice;
        const itemMarketAmount = itemData.marketAmount;

        currentStructure.push(
            <td>
                <div className="item">
                    <div>
                        <input type="checkbox" id={`productList_${i}`} onClick={event => {productTableBoxChecked(event, itemList[i])}} />
                        <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(itemIcon).substring(0, 2)}000/${itemList[i].hq ? 'hq/' : ''}0${itemIcon}.png`} />
                        <CopyToClipboard text={itemName}>
                            <div className="clickToCopy">{itemName}</div>
                        </CopyToClipboard>
                        <div className="hq">
                            {itemList[i].hq ? '\uE03C' : ''}
                        </div>
                    </div>
                    <div className="amount">
                        ×{itemList[i].amount}
                    </div>
                </div>
            </td>
        );
        currentStructure.push(
            <td>
                <div>
                    <img src="http://oss.coinaqrs.com/ffxivasset/060412_hr1.png" />
                    {!itemList[i].hq && itemPurchasable ? itemShopPrice : '-'}{!itemList[i].hq && itemPurchasable && !itemNoCondition ? '*' : ''}
                </div>
            </td>
        );

        bodyStructure.push(<tr>{currentStructure}</tr>);
    }

    finalStructure.push(<thead>{headStructure}</thead>);
    finalStructure.push(<tbody>{bodyStructure}</tbody>);

    return finalStructure;
}

export function generateMaterialTable(type: string) {
    // 如果此时还没有生成任务数据，则先暂时不进行渲染
    if(ReservationStore.allJobDirectMaterialList == undefined && ReservationStore.currentJobProductList == undefined) return;

    let itemList: any[];
    if(type == 'Direct') {
        itemList = ReservationStore.currentJobDirectMaterialList;
    } else if(type == 'Basic') {
        itemList = ReservationStore.currentJobBasicMaterialList;
    } else {
        itemList = ReservationStore.allJobDirectMaterialList;
    }
    for(let i = 0; i < itemList.length; i++) {
        if(itemList[i].amount == 0) {
            itemList.splice(i, 1);
            i--;
        }
    }

    let headStructure = [];
    let bodyStructure = [];
    let finalStructure = [];

    headStructure.push(
        <tr>
            <th>
                [{itemList.length}] {type == 'Direct' ? '直接' : '基础'}材料
            </th>
        </tr>
    );

    let crystalList = [], handList = [], armorAccessoriesList = [], ingredientList = [], reagentList = [], clothLeatherList = [], stoneMetalList = [], lumberBoneMealsSeafoodList = [], otherList = [];
    for(let i = 0; i < itemList.length; i++) {
        const cate = getItemSortOrder(itemList[i].id).uiCate;
        switch(true) {
            case (cate > 0 && cate <= 32): handList.push(itemList.slice(i, i + 1)[0]); break;
            case ((cate >= 34 && cate <= 38) || (cate >= 40 && cate <= 43)): armorAccessoriesList.push(itemList.slice(i, i + 1)[0]); break;
            case (cate == 59): crystalList.push(itemList[i]); break;
            case (cate == 45): ingredientList.push(itemList.slice(i, i + 1)[0]); break;
            case (cate == 54): reagentList.push(itemList.slice(i, i + 1)[0]); break;
            case (cate == 51):
            case (cate == 52): clothLeatherList.push(itemList.slice(i, i + 1)[0]); break;
            case (cate == 48):
            case (cate == 49): stoneMetalList.push(itemList.slice(i, i + 1)[0]); break;
            case (cate == 50):
            case (cate == 53):
            case (cate == 46):
            case (cate == 47): lumberBoneMealsSeafoodList.push(itemList.slice(i, i + 1)[0]); break;
            default: otherList.push(itemList.slice(i, i + 1)[0]);
        }
    }
    const allList = [sortItemListWithoutDeepCopy(crystalList), sortItemListWithoutDeepCopy(handList), sortItemListWithoutDeepCopy(armorAccessoriesList), sortItemListWithoutDeepCopy(ingredientList), sortItemListWithoutDeepCopy(reagentList), sortItemListWithoutDeepCopy(clothLeatherList), sortItemListWithoutDeepCopy(stoneMetalList), sortItemListWithoutDeepCopy(lumberBoneMealsSeafoodList), sortItemListWithoutDeepCopy(otherList)];

    // console.log(crystalList, ingredientList, reagentList, clothLeatherList, stoneMetalList, lumberBoneMealsSeafoodList, otherList);

    let orderCounter = 0;
    for(let i in allList) {
        for(let j = 0; j < allList[i].length; j++) {
            let currentStructure = [];
    
            const itemData = getItemData(allList[i][j].id);
            const itemName = itemData.name;
            const itemIcon = itemData.icon;
            const itemShopPrice = itemData.shopPrice;
            const itemPurchasable = itemData.purchasable;
            const itemNoCondition = itemData.noCondition;
            const itemMarketServers = itemData.marketServers;
            const itemMarketPrice = itemData.marketPrice;
            const itemMarketAmount = itemData.marketAmount;
    
            currentStructure.push(
                <td>
                    <div className="item">
                        <div>
                            <input type="checkbox" onClick={event => {if(type == 'Direct') directMaterialTableBoxChecked(event, allList[i][j]);}} />
                            <img src={`http://oss.coinaqrs.com/ffxivasset/icon/0${String(itemIcon).substring(0, 2)}000/${allList[i][j].hq ? 'hq/' : ''}0${itemIcon}.png`} />
                            <CopyToClipboard text={itemName}>
                                <div className="clickToCopy">{itemName}</div>
                            </CopyToClipboard>
                            <div className="hq">
                                {allList[i][j].hq ? '\uE03C' : ''}
                            </div>
                        </div>
                        <div className="amount">
                            ×{allList[i][j].amount}
                        </div>
                    </div>
                </td>
            );
            currentStructure.push(
                <td>
                    <div>
                        <img src="http://oss.coinaqrs.com/ffxivasset/060570_hr1.png" />
                        <div className="marketData">
                            <div>
                                {itemMarketServers == '' ? '' : `[${itemMarketServers.join('')}]`}
                            </div>
                            <div>
                                <div>
                                    {itemMarketPrice == 0 ? '' : itemMarketPrice}
                                </div>
                                <div>
                                    {itemMarketAmount == 0 ? '' : itemMarketAmount > 999 ? '(999+)' : `(${itemMarketAmount})`}
                                </div>
                            </div>
                        </div>
                    </div>
                </td>
            );
            currentStructure.push(
                <td>
                    <div>
                        <img src="http://oss.coinaqrs.com/ffxivasset/060412_hr1.png" />
                        {!allList[i][j].hq && itemPurchasable ? itemShopPrice : '-'}{!allList[i][j].hq && itemPurchasable && !itemNoCondition ? '*' : ''}
                    </div>
                </td>
            );
    
            bodyStructure.push(<tr>{currentStructure}</tr>);
        }
    }

    finalStructure.push(<thead>{headStructure}</thead>);
    finalStructure.push(<tbody>{bodyStructure}</tbody>);

    return finalStructure;
}

export default observer(class Body extends React.Component {
    render() {
        return (
            ReservationStore.type == 0 ? 
                <div className="table_container">
                    <div className="table">
                        <table className="directMaterial">
                            {generateMaterialTable('All')}
                        </table>
                    </div>
                </div>
            :
                <div className="table_container">
                    <div className="table">
                        <table className="product">
                            {generateProductTable()}
                        </table>
                    </div>
                    <div className="table">
                        <table className="directMaterial" id="reservationDirectMaterialTable">
                            {generateMaterialTable('Direct')}
                        </table>
                    </div>
                    <div className="table">
                        <table className="basicMaterial" id="reservationBasicMaterialTable">
                            {generateMaterialTable('Basic')}
                        </table>
                    </div>
                </div>
        )
    }
});