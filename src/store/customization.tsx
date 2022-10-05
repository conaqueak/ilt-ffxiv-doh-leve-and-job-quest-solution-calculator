import { makeAutoObservable } from "mobx";

import CSVStore from './csv';

class Customization {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    dataCenterList = [
        {id: 1, name: '陆行鸟', icon: '076702', selected: false},
        {id: 2, name: '莫古力', icon: '076717', selected: false},
        {id: 3, name: '猫小胖', icon: '076719', selected: true},
        {id: 4, name: '豆豆柴', icon: '076727', selected: false}
    ];

    dataCenterSelected: number;
    marketboardStatus: number;
    marketboardText: string = '（未装载市场布告板数据）';
    marketboardRequesting: boolean = false;

    dataCenterUpdate = (value: number) => {
        this.dataCenterSelected = value;
    }
    marketboardStatusUpdate = (value: number, total: number, datacenter: string) => {
        this.marketboardStatus = Math.trunc(value / total * 100);
        this.marketboardTextUpdate(this.marketboardStatus, datacenter);
    }
    marketboardTextUpdate = (progress: number, content: any) => {
        if(progress < 100) {
            this.marketboardText = `（正在装载${content}大区数据 ${progress}%）`;
        } else {
            this.marketboardText = `（已装载${content}大区数据）`;
        }
    }
    marketboardRequestingUpdate = (value: boolean) => {
        this.marketboardRequesting = value;
    }

    jobList = [
        {id: 1, name: '刻木匠', iconYellow: '062008', iconBlue: '062502', selected: true},
        {id: 2, name: '锻铁匠', iconYellow: '062009', iconBlue: '062503', selected: false},
        {id: 3, name: '铸甲匠', iconYellow: '062010', iconBlue: '062504', selected: false},
        {id: 4, name: '雕金匠', iconYellow: '062011', iconBlue: '062505', selected: false},
        {id: 5, name: '制革匠', iconYellow: '062012', iconBlue: '062506', selected: false},
        {id: 6, name: '裁衣匠', iconYellow: '062013', iconBlue: '062507', selected: false},
        {id: 7, name: '炼金术士', iconYellow: '062014', iconBlue: '062508', selected: false},
        {id: 8, name: '烹调师', iconYellow: '062015', iconBlue: '062509', selected: false}
    ]

    jobSelected: number;

    jobUpdate = (value: number) => {
        this.jobSelected = value;
    }

    leveTypeList = [
        {id: 19, name: '筹集委托'},
        {id: 18, name: '1-68/80-88级(大规模)制作委托'},
        {id: 26, name: '20-68级(大规模)批发委托'},
        {id: 46, name: '70-78级制作委托'},
        {id: 47, name: '70-78级批发委托'}
    ];

    completedLeveTypeSelected: Array<number> = [];

    completedLeveTypeUpdate = (value: number) => {
        if(this.completedLeveTypeSelected.includes(value)){
            this.completedLeveTypeSelected.splice(this.completedLeveTypeSelected.indexOf(value), 1);
        }else{
            this.completedLeveTypeSelected.push(value);
        }
    }

    optionalList = [
        {id: 1, option: '高品质理符道具', selected: true, icon: '016118'},
        {id: 2, option: '新人优待加持', selected: false, icon: '016227'},
        {id: 3, option: '仅限在城内交接', selected: true, icon: '016208'},
        {id: 4, option: '与职业任务混合', selected: false, icon: '016250'}
    ];

    optionalSelected: Array<number> = [];

    optionalUpdate = (value: number) => {
        if(this.optionalSelected.includes(value)){
            this.optionalSelected.splice(this.optionalSelected.indexOf(value), 1);
        }else{
            this.optionalSelected.push(value);
        }
    }

    jobQuestList = [
        {id: 1, quest: '1级任务'},
        {id: 2, quest: '5级任务'},
        {id: 3, quest: '10级任务'},
        {id: 4, quest: '15级任务'},
        {id: 5, quest: '20级任务'},
        {id: 6, quest: '25级任务'},
        {id: 7, quest: '30级任务'},
        {id: 8, quest: '35级任务'},
        {id: 9, quest: '40级任务'},
        {id: 10, quest: '45级任务'},
        {id: 11, quest: '50级任务'},
        {id: 12, quest: '50级分界任务'},
        {id: 13, quest: '53级任务'},
        {id: 14, quest: '55级任务'},
        {id: 15, quest: '58级任务'},
        {id: 16, quest: '60级任务'},
        {id: 17, quest: '60级分界任务'}
    ];

    jobQuestSelected: number = 0;

    jobQuestUpdate = (value: number) => {
        if(this.jobQuestSelected != value){
            this.jobQuestSelected = value;
        }else{
            this.jobQuestSelected = 0;
        }
    }

    currentLevel = 1
    targetLevel = 90
    currentExp = 0
    targetExp = 0

    currentExpToNext = 300
    targetExpToNext = 0
    
    challengeLogTypesProgress = 0
    challengeLogTimesProgress = 0

    levelCurrentLimiter = (e: any) => {
        const target = e.target;
        let value = target.value.replace(/^0+/g, '');
        if(value === '' || Number(value) < 1){
            value = 1
        }else if(Number(value) >= 90){
            value = 89
        }
        this.currentLevel = value;
        this.expCurrentToNextUpdate();
        this.expCurrentUpdate();
    }

    levelTargetLimiter = (e: any) => {
        const target = e.target;
        let value = target.value.replace(/[^0-9]/g, '').replace(/^0+/g, '');
        if(value === '' || Number(value) < 1){
            value = 1
        }else if(Number(value) > 90){
            value = 90
        }
        this.targetLevel = value;
        this.expTargetToNextUpdate();
        this.expTargetUpdate();
    }

    expCurrentLimiter = (e?: any) => {
        const target = e.target;
        let value = Number(target.value.replace(/[^0-9]/g, ''));
        if(value === null){
            value = 0;
        }
        if(value >= this.currentExpToNext) {
            value = this.currentExpToNext - 1;
        }
        this.currentExp = value;
    }

    expCurrentUpdate = () => {
        if(this.currentExp >= this.currentExpToNext) {
            this.currentExp = this.currentExpToNext - 1;
        }
    }

    expTargetLimiter = (e: any) => {
        if(this.targetLevel == 90) {
            this.targetExp = 0;
            return;
        }
        const target = e.target;
        let value = Number(target.value.replace(/[^0-9]/g, ''));
        if(value === null){
            value = 0
        }
        if(value >= this.targetExpToNext) {
            value = this.targetExpToNext - 1;
        }
        this.targetExp = value;
    }

    expTargetUpdate = () => {
        if(this.targetExp >= this.targetExpToNext) {
            this.targetExp = this.targetExpToNext - 1;
        }
        if(this.targetExp < 0) this.targetExp = 0;
    }

    expCurrentToNextUpdate = () => {
        for(let i in CSVStore.paramGrow) {
            if(CSVStore.paramGrow[i].level == this.currentLevel) {
                this.currentExpToNext = CSVStore.paramGrow[i].toNextExp;
                break;
            }
        }
    }

    expTargetToNextUpdate = () => {
        if(this.targetLevel == 90) {
            this.targetExpToNext = 0;
            return;
        }
        for(let i in CSVStore.paramGrow) {
            if(CSVStore.paramGrow[i].level == this.targetLevel) {
                this.targetExpToNext = CSVStore.paramGrow[i].toNextExp;
                break;
            }
        }
    }

    challengeLogTypesLimiter = (e: any) => {
        const target = e.target;
        let value = Number(target.value.replace(/[^0-9]/g, ''));
        if(value === null){
            value = 0
        }else if(value > 5){
            value = 5
        }
        this.challengeLogTypesProgress = value;
    }

    challengeLogTimesLimiter = (e: any) => {
        const target = e.target;
        let value = Number(target.value.replace(/[^0-9]/g, ''));
        if(value === null){
            value = 0
        }else if(value > 20){
            value = 20
        }
        this.challengeLogTimesProgress = value;
    }
}

export default new Customization();