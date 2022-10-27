import * as React from 'react';
import { observer } from 'mobx-react';

import * as selection from '../../../ts/selection';
import CustomizationStore from '../../../store/customization';

export default observer(class ChallengeLog extends React.Component {
    completedLeveTypeStructure = (
        <ul>
            {CustomizationStore.leveTypeList.map(item => <li key={item.id} onClick={(event) => {this.onClick(event, item.id)}}><img className="icon_square" src={`http://oss.coinaqrs.com/ffxivasset/071041_hr1.png`} /><div>{item.name}</div></li>)}
        </ul>
    );
    iconStatusUpdate(event: any) {
        if(event.currentTarget.classList.contains('selected')){
            event.currentTarget.childNodes[0].attributes[1].value = 'http://oss.coinaqrs.com/ffxivasset/071045_hr1.png';
        }else{
            event.currentTarget.childNodes[0].attributes[1].value = 'http://oss.coinaqrs.com/ffxivasset/071041_hr1.png'
        }
    }
    onClick(event: any, id: number) {
        selection.multipleSelected(event);
        CustomizationStore.completedLeveTypeUpdate(id);
        this.iconStatusUpdate(event);
    }
    render() {
        return (
            <div className="challengeLog">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/061435_hr1.png" />
                    <div>挑战笔记</div>
                </div>
                <div className="content">
                    <div className="progress">
                        <div>已完成种类（&nbsp;<input type="text" name="challengeLogTypes" value={CustomizationStore.challengeLogTypesProgress} onChange={CustomizationStore.challengeLogTypesLimiter} maxLength={2} />&nbsp;/ 5 ）</div>
                        <div>已完成次数（&nbsp;<input type="text" name="challengeLogTimes" value={CustomizationStore.challengeLogTimesProgress} onChange={CustomizationStore.challengeLogTimesLimiter} maxLength={2} />&nbsp;/ 20 ）</div>
                    </div>
                    <div className="completed">
                        {this.completedLeveTypeStructure}
                    </div>
                </div>
            </div>
        )
    }
});