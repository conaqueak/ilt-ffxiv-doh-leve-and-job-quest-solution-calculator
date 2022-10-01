import * as React from 'react';

export class About extends React.Component {
    text = [
        {id: 1, content: '凍檸茶@柔风海湾/龙巢神殿'},
        {id: 2, content: '数据版本 6.11'}
    ];
    list = (
        <ul>
            {this.text.map(item => <li key={item.id}>{item.content}</li>)}
        </ul>
    );
    render() {
        return (
            <div className="about">
                {this.list}
            </div>
        )
    }
}