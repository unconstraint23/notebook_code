function packageTestSet(testSet, treeData) {
    let childrenSet = new Array();
    if (treeData && treeData.length > 0) {
        for (let i = 0; i < treeData.length; i++) {
            if ((testSet.id == treeData[i].parentId && treeData[i].level > 0)) {
                packageTestSet(treeData[i], treeData);//递归子元素
                childrenSet.push(treeData[i]);
            }
        }
        if (childrenSet.length > 0) {
            testSet.hasChildSet = true;
            testSet.testCaseList = childrenSet.sort((a, b) => {
                if (a.index == b.index) {
                    return a.id - b.id
                } else {
                    return a.index - b.index
                }
            })
        } else {
            testSet.hasChildSet = false;
            testSet.testCaseList = [];
        }
    }
    return testSet;

}

function treeUtil(catalogs, start, end) {
    let ptree = [];
    for (let i = start; i < end; i++) {
        if (catalogs[i].parentId == null || catalogs[i].parentId == 0) {
            let o = packageTestSet(catalogs[i], catalogs);
            ptree.push(o);
        }
    }
    return ptree;
}

this.onmessage = (event) => {
    const { 
            data: catalogs,
            start,
            end
     } = event.data;
     console.log(event.data)
    // let result = treeUtil(catalogs, start, end)

    // postMessage({ type: 'response', data: result });
}