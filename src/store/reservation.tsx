import { makeAutoObservable } from "mobx";

import { getAllJobQuestList, getSingleJobQuestList } from "../ts/getQuestList";
import { getItemListByQuestList, getDirectMaterialListByQuestList, getDirectMaterialListByItemList, getBasicMaterialListByItemList } from '../ts/getQuestListDetail';

class Reservation {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    type: number = 0;
    typeUpdate = (value: number) => {
        this.type = value;
    }

    allJobDirectMaterialList: any = undefined;
    currentJobProductList: any = undefined;
    currentJobDirectMaterialList: any = undefined;
    currentJobBasicMaterialList: any = undefined;
    allJobDirectMaterialListUpdate = () => {
        this.allJobDirectMaterialList = getDirectMaterialListByQuestList(getAllJobQuestList());
    }
    currentJobProductListUpdate = (value: number) => {
        this.currentJobProductList = getItemListByQuestList(getSingleJobQuestList(value));
        this.currentJobDirectMaterialListUpdate();
    }
    currentJobDirectMaterialListUpdate = () => {
        this.currentJobDirectMaterialList = getDirectMaterialListByItemList(this.currentJobProductList);
        this.currentJobBasicMaterialListUpdate();
    }
    currentJobBasicMaterialListUpdate = () => {
        this.currentJobBasicMaterialList = getBasicMaterialListByItemList(this.currentJobDirectMaterialList);
    }
}

export default new Reservation();