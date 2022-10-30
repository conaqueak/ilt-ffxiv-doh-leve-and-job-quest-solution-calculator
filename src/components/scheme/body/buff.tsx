import * as React from 'react';
import { observer } from 'mobx-react';

export default observer(class Buff extends React.Component {
    render() {
        return (
            <img className="icon_buff" src="http://oss.coinaqrs.com/ffxivasset/016227_hr1.png" />
        )
    }
});