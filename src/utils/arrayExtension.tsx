import deepCopy from './deepCopy';

export function arrayExistenceCheck(array: any) {
    for(let i in array) {
        if(Array.isArray(array[i])) {
            return true;
        } else {
            continue;
        }
    }
    return false;
}

export function turnNestedArrayToSingleArray(array: any) {
    let arrayCopy = deepCopy(array);
    while(arrayExistenceCheck(arrayCopy)) {
        for(let i = 0; i < arrayCopy.length; i++) {
            if(Array.isArray(arrayCopy[i])) {
                arrayCopy = arrayCopy.concat(arrayCopy[i]);
                arrayCopy.splice(i, 1);
                i--;
            }
        }
    }
    return arrayCopy;
}