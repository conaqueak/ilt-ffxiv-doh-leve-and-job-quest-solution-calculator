export default function deepCopy(target: any) {
    let copy: any;
    if(Array.isArray(target)) {
        copy = [];
        for(let i in target) {
            if(Array.isArray(target[i]) || typeof target[i] == 'object') {
                copy.push(deepCopy(target[i]));
            } else {
                copy.push(target[i]);
            }
        }
    } else if(typeof target == 'object') {
        copy = {};
        for(let key in target) {
            if(typeof target[key] == 'object') {
                copy[key] = deepCopy(target[key]);
            } else {
                copy[key] = target[key];
            }
        }
    }
    return copy;
}