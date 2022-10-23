import { makeAutoObservable } from "mobx";

import CustomizationStore from './customization';
import SchemeStore from './scheme';

import deepCopy from "../utils/deepCopy";

import getQuestList from "../ts/getQuestList";
import getQuestListDetail from "../ts/getQuestListDetail";
import { getDirectMaterialListByItemList, getBasicMaterialListByItemList } from '../ts/getQuestListDetail';

class Schedule {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    jobID: number = 0;
    jobName: string = '刻木匠';
    jobIcon: string = '062008';
    
    jobUpdate = () => {
        function searchID(jobID: number): any {
            for(let i in CustomizationStore.jobList) {
                if(jobID == CustomizationStore.jobList[i].id) {
                    return {
                        name: CustomizationStore.jobList[i].name,
                        icon: CustomizationStore.jobList[i].iconBlue
                    }
                }
            }
        }
        this.jobID = CustomizationStore.jobSelected;
        this.jobName = searchID(this.jobID).name;
        this.jobIcon = searchID(this.jobID).icon;
    }

    currentLevel: number = 1;
    targetLevel: number = 90;
    currentExp: number = 0;
    targetExp: number = 0;
    currentExpToNext: number = 0;
    targetExpToNext: number = 0;

    levelUpdate = () => {
        this.currentLevel = CustomizationStore.currentLevel;
        this.targetLevel = CustomizationStore.targetLevel;
        this.currentExp = CustomizationStore.currentExp;
        this.targetExp = CustomizationStore.targetExp;
        this.currentExpToNext = CustomizationStore.currentExpToNext;
        this.targetExpToNext = CustomizationStore.targetExpToNext;
    }

    challengeLogTimesProgress: number = 0;
    challengeLogTypesProgress: number = 0;
    challengeLogTypesCompletion: number[] = [];

    challengeLogUpdate = () => {
        this.challengeLogTimesProgress = CustomizationStore.challengeLogTimesProgress;
        this.challengeLogTypesProgress = CustomizationStore.challengeLogTypesProgress;
        this.challengeLogTypesCompletion = CustomizationStore.completedLeveTypeSelected;
        // 如果填写的已完成类型数量小于选择的已完成类型数量，则自动修改
        if(this.challengeLogTypesCompletion.length > this.challengeLogTypesProgress) {
            this.challengeLogTypesProgress = this.challengeLogTypesCompletion.length;
        }
    }

    highQuality: boolean = true;
    buff: boolean = true;
    inCityOnly: boolean = false;
    mixWithJobQuest: boolean = false;

    optionalUpdate = () => {
        if(CustomizationStore.optionalSelected.includes(1)) {
            this.highQuality = true;
        } else {
            this.highQuality = false;
        }
        if(CustomizationStore.optionalSelected.includes(2)) {
            this.buff = true;
        } else {
            this.buff = false;
        }
        if(CustomizationStore.optionalSelected.includes(3)) {
            this.inCityOnly = true;
        } else {
            this.inCityOnly = false;
        }
        if(CustomizationStore.optionalSelected.includes(4)) {
            this.mixWithJobQuest = true;
        } else {
            this.mixWithJobQuest = false;
        }
    }

    jobQuestCompletion: number = 0;

    jobQuestCompletionUpdate = () => {
        this.jobQuestCompletion = CustomizationStore.jobQuestSelected;
    }

    scheduleAllowance: any = {};
    scheduleCost: any = {};
    scheduleIDSelected: number = 1;
    scheduleSelected: any = undefined;

    scheduleUpdate = () => {
        this.scheduleAllowance = getQuestList(1, this.jobID, this.currentLevel, this.currentExp, this.targetLevel, this.targetExp, this.challengeLogTimesProgress, this.challengeLogTypesProgress, deepCopy(this.challengeLogTypesCompletion), this.highQuality, this.buff, this.inCityOnly, this.mixWithJobQuest, this.jobQuestCompletion);
        this.scheduleCost = getQuestList(2, this.jobID, this.currentLevel, this.currentExp, this.targetLevel, this.targetExp, this.challengeLogTimesProgress, this.challengeLogTypesProgress, deepCopy(this.challengeLogTypesCompletion), this.highQuality, this.buff, this.inCityOnly, this.mixWithJobQuest, this.jobQuestCompletion);

        Object.assign(this.scheduleAllowance, getQuestListDetail(this.scheduleAllowance.questList));
        Object.assign(this.scheduleCost, getQuestListDetail(this.scheduleCost.questList));

        SchemeStore.schemeAllowanceAllowance = this.scheduleAllowance.allowance;
        SchemeStore.schemeCostAllowance = this.scheduleCost.allowance;

        SchemeStore.schemeAllowanceTotalGilGains = this.scheduleAllowance.totalGilGains;
        SchemeStore.schemeCostTotalGilGains = this.scheduleCost.totalGilGains;

        SchemeStore.schemeAllowanceTotalExpGains = this.scheduleAllowance.totalExpGains;
        SchemeStore.schemeCostTotalExpGains = this.scheduleCost.totalExpGains;

        SchemeStore.schemeAllowanceTargetTotalExp = this.scheduleAllowance.targetTotalExp;
        SchemeStore.schemeCostTargetTotalExp = this.scheduleCost.targetTotalExp;

        SchemeStore.schemeAllowanceActualTotalExp = this.scheduleAllowance.actualTotalExp;
        SchemeStore.schemeCostActualTotalExp = this.scheduleCost.actualTotalExp;

        SchemeStore.schemeAllowanceDirectMaterialPrice = this.scheduleAllowance.directMaterialPrice;
        SchemeStore.schemeCostDirectMaterialPrice = this.scheduleCost.directMaterialPrice;

        SchemeStore.schemeAllowanceBasicMaterialPrice = this.scheduleAllowance.basicMaterialPrice;
        SchemeStore.schemeCostBasicMaterialPrice = this.scheduleCost.basicMaterialPrice;

        SchemeStore.schemeAllowancePrice = Math.floor(this.scheduleAllowance.price / 10000) * 10000;
        SchemeStore.schemeCostPrice = Math.floor(this.scheduleCost.price / 10000) * 10000;

        SchemeStore.schemeAllowanceItemStorage = this.scheduleAllowance.itemStorageSpace;
        SchemeStore.schemeCostItemStorage = this.scheduleCost.itemStorageSpace;

        SchemeStore.schemeAllowanceDuration = Math.ceil((this.scheduleAllowance.prepareTimeEstimate + this.scheduleAllowance.craftTimeEstimate) / 60);
        SchemeStore.schemeCostDuration = Math.ceil((this.scheduleCost.prepareTimeEstimate + this.scheduleCost.craftTimeEstimate) / 60);

        SchemeStore.schemeAllowanceLogTimesProgress = this.scheduleAllowance.logTimesProgress;
        SchemeStore.schemeCostLogTimesProgress = this.scheduleCost.logTimesProgress;

        SchemeStore.schemeAllowanceLogTypesProgress = this.scheduleAllowance.logTypesProgress;
        SchemeStore.schemeCostLogTypesProgress = this.scheduleCost.logTypesProgress;

        SchemeStore.schemeAllowanceLogTypesCompletion = this.scheduleAllowance.logTypesCompletion;
        SchemeStore.schemeCostLogTypesCompletion = this.scheduleCost.logTypesCompletion;
    }

    jobNameReference: any = {
        "刻木匠": "Carpenter",
        "锻铁匠": "Blacksmith",
        "铸甲匠": "Armorer",
        "雕金匠": "Goldsmith",
        "制革匠": "Leatherworker",
        "裁衣匠": "Weaver",
        "炼金术士": "Alchemist",
        "烹调师": "Culinarian"
    };
    scheduleJobEnglishName: any = undefined;
    scheduleProductList: any = undefined;
    scheduleMaterialDirectList: any = undefined;
    scheduleMaterialBasicList: any = undefined;

    scheduleSelectedUpdate = (value: number) => {
        this.scheduleIDSelected = value;
        if(this.scheduleIDSelected == 1) {
            this.scheduleSelected = this.scheduleAllowance;
        } else {
            this.scheduleSelected = this.scheduleCost;
        }
        this.scheduleProductList = this.scheduleSelected.itemList;
        this.scheduleMaterialDirectList = getDirectMaterialListByItemList(this.scheduleProductList);
        this.scheduleMaterialBasicList = getBasicMaterialListByItemList(this.scheduleMaterialDirectList);
        this.scheduleJobEnglishName = this.jobNameReference[`${this.jobName}`];
    }

    scheduleMaterialDirectListCalculate = () => {
        this.scheduleMaterialDirectList = getDirectMaterialListByItemList(this.scheduleProductList);
    }
    scheduleMaterialBasicListUpdate = (value: any) => {
        this.scheduleMaterialBasicList = value;
    }
    scheduleMaterialBasicListCalculate = () => {
        this.scheduleMaterialBasicList = getBasicMaterialListByItemList(this.scheduleMaterialDirectList);
    }

    generate = () => {
        this.jobUpdate();
        this.levelUpdate();
        this.challengeLogUpdate();
        this.optionalUpdate();
        this.jobQuestCompletionUpdate();

        this.scheduleUpdate();
    }
}

export default new Schedule();