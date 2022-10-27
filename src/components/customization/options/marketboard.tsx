import * as React from 'react';
import { observer } from 'mobx-react';

import * as selection from '../../../ts/selection';
import CustomizationStore from '../../../store/customization';

import sendRequest from '../../../ts/request/marketboard';

export default observer(class Marketboard extends React.Component {
    dataCenterStructure = (
        <ul>
            {CustomizationStore.dataCenterList.map(item => <li key={item.id} onClick={(event) => {this.onClick(event, item.id)}} className={item.selected ? 'selected' : ''}><img className="icon_square" src={`http://oss.coinaqrs.com/ffxivasset/${item.icon}_hr1.png`} /><div>{item.name}</div></li>)}
        </ul>
    );
    onClick(event: any, id: number) {
        if(id == CustomizationStore.dataCenterSelected) return;
        selection.selected(event);
        CustomizationStore.dataCenterUpdate(id);
    }
    componentDidMount() {
        for(let i in CustomizationStore.dataCenterList) {
            if(CustomizationStore.dataCenterList[i].selected){
                CustomizationStore.dataCenterUpdate(CustomizationStore.dataCenterList[i].id);
                break;
            }
        }
    }
    render() {
        return (
            <div className="marketboard">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/060570_hr1.png" />
                    <div>市场布告板</div>
                </div>
                <button disabled={CustomizationStore.marketboardRequesting ? true : false} onClick={() => {sendRequest(CustomizationStore.dataCenterSelected);}}>下载实时数据</button>
                {this.dataCenterStructure}
                <div>{CustomizationStore.marketboardText}</div>
            </div>
        )
    }
});