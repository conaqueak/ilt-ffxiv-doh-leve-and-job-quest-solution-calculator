import * as React from 'react';
import { observer } from 'mobx-react';

import * as selection from '../../../ts/selection';
import CustomizationStore from '../../../store/customization';

export default observer(class JobQuest extends React.Component {
    jobQuestStructure = (
        <ul>
            {CustomizationStore.jobQuestList.map(item => <li key={item.id} onClick={(event) => {this.onClick(event, item.id)}}><img className="icon_square" src={`http://oss.coinaqrs.com/ffxivasset/071141_hr1.png`} /><div>{item.quest}</div></li>)}
        </ul>
    );
    iconStatusUpdate(event: any) {
        for(let i = 0; i < event.currentTarget.parentNode.childNodes.length; i++){
            if(event.currentTarget.parentNode.childNodes[i].classList.contains('selected')){
                event.currentTarget.parentNode.childNodes[i].childNodes[0].attributes[1].value = 'http://oss.coinaqrs.com/ffxivasset/071145_hr1.png';
            }else{
                event.currentTarget.parentNode.childNodes[i].childNodes[0].attributes[1].value = 'http://oss.coinaqrs.com/ffxivasset/071141_hr1.png'
            }
        }
    }
    onClick(event: any, id: number) {
        if(CustomizationStore.jobQuestSelected == id && id != 1) return;
        selection.continuousSelected(event);
        CustomizationStore.jobQuestUpdate(id);
        this.iconStatusUpdate(event);
    }
    render() {
        return (
            <div className="jobQuest">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/071142_hr1.png" />
                    <div>职业任务</div>
                </div>
                {this.jobQuestStructure}
            </div>
        )
    }
});