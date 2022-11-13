import * as React from 'react';
import { observer } from 'mobx-react';

import Header from './reservation/header';
import Body from './reservation/body';

import MainStore from '../store/main';
import ReservationStore from '../store/reservation';

export default observer(class Reservation extends React.Component {
    render() {
        return (
            <div className="board workbench" style={{
                visibility: MainStore.boardStatus == 99 ? 'visible' : 'hidden',
                opacity: MainStore.boardStatus == 99 ? '1' : '0',
                transform: MainStore.boardStatus == 99 ? 'scale(1)' : 'scale(.9)',
                width: ReservationStore.type == 0 ? '530px' : ''
                }}>
                    <Header />
                    <Body />
            </div>
        )
    }
});