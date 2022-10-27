export function selected(e: any) {
    for(let i = 0; i < e.currentTarget.parentNode.childNodes.length; i++) {
        e.currentTarget.parentNode.childNodes[i].classList.remove('selected');
    }
    e.currentTarget.classList.add('selected');
};

export function multipleSelected(e: any) {
    e.currentTarget.classList.toggle('selected');
};

export function continuousSelected(e: any) {
    const notOnly = e.currentTarget.parentNode.childNodes[1].classList.contains('selected');
    for(let i = 0; i < e.currentTarget.parentNode.childNodes.length; i++) {
        if(e.currentTarget == e.currentTarget.parentNode.childNodes[i]) continue;
        e.currentTarget.parentNode.childNodes[i].classList.remove('selected');
    }
    let i;
    for(i = 0; i < e.currentTarget.parentNode.childNodes.length && e.currentTarget != e.currentTarget.parentNode.childNodes[i]; i++) {
        e.currentTarget.parentNode.childNodes[i].classList.add('selected');
    }
    if(i == 0 && !notOnly) {
        e.currentTarget.classList.toggle('selected');
    } else {
        e.currentTarget.classList.add('selected');
    }
};