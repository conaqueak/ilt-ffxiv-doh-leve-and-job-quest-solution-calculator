import * as React from 'react';
import { observer } from 'mobx-react';

import * as selection from '../../../ts/selection';
import CustomizationStore from '../../../store/customization';

export default observer(class Optional extends React.Component {
    optionalStructure = (
        <ul>
            {CustomizationStore.optionalList.map(item => <li key={item.id} className={item.selected ? 'selected' : ''} onClick={(event) => {this.onClick(event, item.id)}}><img className="icon_buff" src={`http://oss.coinaqrs.com/ffxivasset/${item.icon}_hr1.png`} /><div>{item.option}</div></li>)}
        </ul>
    );
    onClick(event: any, id: number) {
        selection.multipleSelected(event);
        CustomizationStore.optionalUpdate(id);
    }
    componentDidMount() {
        for(let i in CustomizationStore.optionalList) {
            if(CustomizationStore.optionalList[i].selected){
                CustomizationStore.optionalUpdate(CustomizationStore.optionalList[i].id);
            }
        }
    }
    render() {
        return (
            <div className="mode">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/071042_hr1.png" />
                    <div>设计可选项</div>
                </div>
                {this.optionalStructure}
            </div>
        )
    }
});