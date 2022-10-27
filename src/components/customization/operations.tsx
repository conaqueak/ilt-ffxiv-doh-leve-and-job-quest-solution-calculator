import * as React from 'react';
import { observer } from 'mobx-react';

import MainStore from '../../store/main';
import CustomizationStore from '../../store/customization';
import ScheduleStore from '../../store/schedule';
import ReservationStore from '../../store/reservation';

import { getAllItemID } from '../../ts/getQuestListDetail';

export default observer(class Operations extends React.Component {
    render() {
        return (
            <div className="operations">
                <button onClick={() => {
                    ReservationStore.allJobDirectMaterialListUpdate();
                    ReservationStore.typeUpdate(0);
                    MainStore.boardStatusUpdate(99);
                }}>材料现货储备清单</button>
                <button onClick={() => {
                    ReservationStore.currentJobProductListUpdate(CustomizationStore.jobSelected);
                    ReservationStore.typeUpdate(1);
                    MainStore.boardStatusUpdate(99);
                }}>职业现货储备清单</button>
                <button onClick={() => {
                    // getAllItemID();
                    ScheduleStore.generate();
                    MainStore.boardStatusUpdate(1);
                }}>生成方案</button>
            </div>
        )
    }
});