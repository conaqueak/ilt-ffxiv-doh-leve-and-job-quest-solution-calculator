import * as React from 'react';
import { observer } from 'mobx-react';

import CustomizationStore from '../../../store/customization';

export default observer(class Level extends React.Component {
    render() {
        return (
            <div className="level">
                <div className="title">
                    <img className="icon_square" src="http://oss.coinaqrs.com/ffxivasset/065001_hr1.png" />
                    <div>等级与经验</div>
                </div>
                <input type="text" name="levelCurrent" value={CustomizationStore.currentLevel} onChange={CustomizationStore.levelCurrentLimiter} maxLength={3} />级（&nbsp;<input type="text" className="input_exp" name="expCurrent" value={CustomizationStore.currentExp} onChange={CustomizationStore.expCurrentLimiter} maxLength={8} />&nbsp;/<span className="to_next_exp">{CustomizationStore.currentExpToNext.toLocaleString()}</span>） → <input type="text" name="levelTarget" value={CustomizationStore.targetLevel} onChange={CustomizationStore.levelTargetLimiter} maxLength={3} />级（&nbsp;<input type="text" className="input_exp" name="expTarget" value={CustomizationStore.targetExp} onChange={CustomizationStore.expTargetLimiter} maxLength={8} />&nbsp;/<span className="to_next_exp">{CustomizationStore.targetExpToNext.toLocaleString()}</span>）
            </div>
        )
    }
});