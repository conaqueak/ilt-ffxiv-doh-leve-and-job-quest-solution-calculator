import * as React from 'react';
import { observer } from 'mobx-react';

import Header from './customization/header';
import Options from './customization/options';
import Operations from './customization/operations';

import MainStore from '../store/main';

export default observer(class Customization extends React.Component {
    render() {
        return (
            <div className="board generator_board" style={{
                visibility: MainStore.boardStatus == 0 ? 'visible' : 'hidden',
                opacity: MainStore.boardStatus == 0 ? '1' : '0',
                transform: MainStore.boardStatus == 0 ? 'scale(1)' : 'scale(.9)'
                }}>
                <Header />
                <Options />
                <Operations />
            </div>
        )
    }
});