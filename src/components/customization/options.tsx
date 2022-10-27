import * as React from 'react';

import Marketboard from './options/marketboard';
import Job from './options/job';
import Level from './options/level';    
import ChallengeLog from './options/challengeLog';
import JobQuest from './options/jobQuest';
import Optional from './options/optional';

export default class Options extends React.Component {
    render() {
        return (
            <div className="options">
                <Marketboard />
                <Job />
                <Level />
                <ChallengeLog />
                <JobQuest />
                <Optional />
            </div>
        )
    }
}