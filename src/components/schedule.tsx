import * as React from 'react';
import { observer } from 'mobx-react';

import Header from './schedule/header';
import Body from './schedule/body';

import MainStore from '../store/main';

export default observer(class Schedule extends React.Component {
    render() {
        return (
            <div className="board project_board" style={{
                visibility: MainStore.boardStatus == 2 ? 'visible' : 'hidden',
                opacity: MainStore.boardStatus == 2 ? '1' : '0',
                transform: MainStore.boardStatus == 2 ? 'scale(1)' : 'scale(.9)'
                }}>
                    <Header />
                    <Body />
            </div>
        )
    }
});