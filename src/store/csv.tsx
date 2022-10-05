import { makeAutoObservable } from "mobx";

class CSV {
    constructor() {
        makeAutoObservable(this,
            {
                item: false,
                itemUICategory: false,
                recipe: false,
                paramGrow: false,
                leve: false,
                craftLeve: false,
                quest: false,
                questRequirement: false,
                gilShopInfo: false,
                leveIssuer: false,
                eNpcResident: false,
                level: false,
                placeName: false,
                territoryType: false
            }, { autoBind: true });
    }

    item: any; // 已实装
    itemUICategory: any; // 已实装
    recipe: any; // 已实装
    paramGrow: any; // 已实装
    leve: any; // 已实装
    craftLeve: any; // 已实装
    quest: any; // 已实装
    questRequirement: any; // 已实装
    gilShopInfo: any; // 已实装
    leveIssuer: any; // 已实装
    eNpcResident: any; // 已实装
    level: any; // 已实装
    placeName: any; // 已实装
    territoryType: any; // 已实装

    itemUpdate = (value: any) => {
        this.item = value;
    }
    itemUICategoryUpdate = (value: any) => {
        this.itemUICategory = value;
    }
    recipeUpdate = (value: any) => {
        this.recipe = value;
    }
    paramGrowUpdate = (value: any) => {
        this.paramGrow = value;
    }
    leveUpdate = (value: any) => {
        this.leve = value;
    }
    craftLeveUpdate = (value: any) => {
        this.craftLeve = value;
    }
    questUpdate = (value: any) => {
        this.quest = value;
    }
    questRequirementUpdate = (value: any) => {
        this.questRequirement = value;
    }
    gilShopInfoUpdate = (value: any) => {
        this.gilShopInfo = value;
    }
    leveIssuerUpdate = (value: any) => {
        this.leveIssuer = value;
    }
    eNpcResidentUpdate = (value: any) => {
        this.eNpcResident = value;
    }
    levelUpdate = (value: any) => {
        this.level = value;
    }
    placeNameUpdate = (value: any) => {
        this.placeName = value;
    }
    territoryTypeUpdate = (value: any) => {
        this.territoryType = value;
    }
}

export default new CSV();