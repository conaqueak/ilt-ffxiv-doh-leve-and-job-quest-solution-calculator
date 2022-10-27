import * as React from 'react';
import { observer } from 'mobx-react';

import * as selection from '../../../ts/selection';
import CustomizationStore from '../../../store/customization';

export default observer(class Job extends React.Component {
    jobStructure = (
        <ul>
            {CustomizationStore.jobList.map(item => <li key={item.id} onClick={(event) => {this.onClick(event, item.id)}} className={item.selected ? 'selected' : ''}><img className="icon_square" src={`http://oss.coinaqrs.com/ffxivasset/${item.iconYellow}_hr1.png`} /><div>{item.name}</div></li>)}
        </ul>
    );
    onClick(event: any, id: number) {
        if(id == CustomizationStore.jobSelected) return;
        selection.selected(event);
        CustomizationStore.jobUpdate(id);
    }
    componentDidMount() {
        for(let i in CustomizationStore.jobList) {
            if(CustomizationStore.jobList[i].selected) {
                CustomizationStore.jobUpdate(CustomizationStore.jobList[i].id);
                break;
            }
        }
    }
    render() {
        return (
            <div className="job">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/060994_hr1.png" />
                    <div>
                        能工巧匠
                    </div>
                </div>
                {this.jobStructure}
            </div>
        )
    }
});