import { Checkbox, FormControlLabel, Paper, Typography } from '@mui/material';
import React from 'react';
import './style.css';

interface ParentCheckboxProps {
    feature: any;
    addIdsHandler: any;
    checkedList: string[];
    parentColor: string;
    className?: string;
    indentLevel?: number; 
    isAdmin?: boolean;
}

const ParentCheckbox: React.FC<ParentCheckboxProps> = ({ feature, addIdsHandler, checkedList, parentColor, className,indentLevel = 0, isAdmin }) => {
    const onCheckedHandler = (checked: boolean, id: string) => {
        addIdsHandler(id, checked);
    };

    const parentCheckboxStyle: React.CSSProperties = {
        color: isAdmin? "var(--gray)" : parentColor,
        fontSize: 'var(--f20)',
        fontWeight: indentLevel === 0 ? 'bold' : 'normal',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '20px',
        cursor: isAdmin ? 'not-allowed' : 'pointer',
    };

    const leftLineStyle: React.CSSProperties = {
        position: 'absolute',
        left: '0px',
        top: '0',
        bottom: '0',
        width: `${indentLevel === 0 ? '7px' : '0'}`, 
        backgroundColor: parentColor,
    };

    const parentCheckboxIconStyle = {
        width: indentLevel === 0 ? 'var(--f26)' : 'var(--f20)', 
        height: indentLevel === 0 ? 'var(--f26)' : 'var(--f20)',
    };
    const lineStyle: React.CSSProperties = {
        borderBottom: '1px solid #ccc', 
    };

    return (
        <>
            {indentLevel > 0 && <div style={lineStyle}></div>}
            <Paper elevation={0} className='stylingForRowsOFPermissions'>
                <div style={leftLineStyle}></div>
                <FormControlLabel
                    label={
                        <div>
                            <Typography
                                style={{
                                    fontSize: indentLevel === 0 ? 'var(--f24)' : 'var(--f16)',
                                    fontWeight: indentLevel === 0 ? 'bold' : 'normal',
                                    fontFamily: indentLevel === 0 ? 'Grpahik Medium' : 'Grpahik regular',
                                    color: "var(--black)",
                                }}
                            >
                                {feature.name}
                            </Typography>
                            <Typography className='stylingForDescription'>{feature.description}</Typography>
                        </div>
                    }
                    control={
                        <div style={{ cursor: isAdmin ? 'not-allowed' : 'default', marginLeft: '14px' }}>
                            <Checkbox
                                onChange={(e: any) => onCheckedHandler(e.target.checked, feature._id)}
                                checked={checkedList.includes(feature._id)}
                                color="default"
                                sx={{
                                    ...parentCheckboxStyle,
                                    '& .MuiSvgIcon-root': {
                                        ...parentCheckboxIconStyle,
                                    },
                                }}
                                className={className}
                                disabled={isAdmin}
                            />
                        </div>
                    }
                />
                {feature?.children?.length > 0 &&
                    feature.children.map((childFeature: any) => (
                        <ParentCheckbox
                            key={childFeature._id}
                            feature={childFeature}
                            addIdsHandler={addIdsHandler}
                            checkedList={checkedList}
                            parentColor={isAdmin? "var(--gray)" : parentColor}
                            className={className}
                            indentLevel={indentLevel + 1}
                            isAdmin={isAdmin}
                        />
                    ))}
            </Paper>
        </>
    );
};

const HierarchyCheckboxes = ({ allFeatures, setCheckList, checkedList, isAdmin = false }: { allFeatures: any, setCheckList: any, checkedList: string[], isAdmin?: boolean  }) => {

    const colorMap: Record<string, string> = {
        mainPermission1: 'var(--secondary)',
        mainPermission2: 'var(--gray)',
        mainPermission3: 'var(--primary)',
        mainPermission4: 'var(--yellow)',
        mainPermission5: 'var(--black)',
        mainPermission6: 'var(--green)',
        mainPermission7: 'var(--secondary)',
        mainPermission8: 'var(--gray)',
        mainPermission9: 'var(--primary)',
        mainPermission10: 'var(--yellow)',
        // Add more as needed
    };

    const featuresWithColors = allFeatures.map((feature: any, index: number) => ({
        ...feature,
        color: colorMap[`mainPermission${index + 1}`] || 'lightgrey', 
    }));

    function findHierarchyById(data: any, id: any, result: any = []) {
        const findItem: any = (arr: any, itemId: any) => {
            for (const item of arr) {
                if (item._id === itemId) {
                    return item;
                }
                if (item.children.length > 0) {
                    const foundInChildren: any = findItem(item.children, itemId);
                    if (foundInChildren) {
                        return foundInChildren;
                    }
                }
            }
            return null;
        };
        const addToResult = (item: any, parent: any = null) => {
            const newItem = { _id: item._id, parentId: parent ? parent._id : null };
            result.push(newItem);
            if (item.children.length > 0) {
                item.children.forEach((child: any) => {
                    addToResult(child, item);
                });
            }
        };
        const selectedItem = findItem(data, id);
        if (selectedItem) {
            addToResult(selectedItem);
        }
        return result;
    }
    function findHierarchyByIdForParent(data: any, id: any, result: any = []) {
        const findItem: any = (arr: any, itemId: any) => {
            for (const item of arr) {
                if (item._id === itemId) {
                    return item;
                }
                if (item.children.length > 0) {
                    const foundInChildren: any = findItem(item.children, itemId);
                    if (foundInChildren) {
                        return foundInChildren;
                    }
                }
            }
            return null;
        };
        const addToResult = (item: any) => {
            const newItem: {
                _id: any;
                parentId: any;
            } = { _id: item._id, parentId: item.parentId || null };
            result.push(newItem);
            if (item.parentId) {
                const parentItem: any = findItem(data, item.parentId);
                if (parentItem) {
                    addToResult(parentItem);
                }
            }
        };
        const selectedItem: any = findItem(data, id);
        if (selectedItem) {
            addToResult(selectedItem);
        }
        return result.reverse(); // Reverse the result to have the hierarchy in the correct order
    }
    const findObjectFromMainArray:any = (data: any, targetId: any) => {
        for (let i: number = 0; i < data.length; i++) {
            const currentObj = data[i];
            if (currentObj._id === targetId) {
                return currentObj;
            }
            if (currentObj.children && currentObj.children.length > 0) {
                const childResult = findObjectFromMainArray(currentObj.children, targetId);
                if (childResult) {
                    return childResult;
                }
            }
        }
        return null;
    }
    const addIdsHandler = (id: string, checked: boolean) => {
        let a = [...checkedList]
        const hierarchyResultForChild:any = findHierarchyById(allFeatures, id);
        let strArray1:any = hierarchyResultForChild.map((item: any) => item._id)
        const hierarchyResultForParent:any = findHierarchyByIdForParent(allFeatures, id);
        let strArray2:any = hierarchyResultForParent.map((item: any) => item._id)
        if (!checked) {
            let findObj:any = findObjectFromMainArray(allFeatures, id)
            if (findObj.parentId) {
                let findParentObj:any = findObjectFromMainArray(allFeatures, findObj.parentId)
                for (const a of findParentObj.children) {
                    if (checkedList.includes(a._id)) {
                        strArray2 = [id]
                    }
                }
            }
        }
        let arr:any[] = [...strArray1, ...strArray2]
        let b:string[] = Array.from(new Set(arr))
        if (checked) {
            let emptyArr: any = []
            for (const ab of b) {
                if (!a.includes(ab)) {
                    emptyArr.push(ab)
                }
            }
            let c:any = Array.from(new Set([...checkedList, ...emptyArr]))
            setCheckList([...c])
        } else {
            let emptyArr: any = checkedList.filter((item: any) => !b.includes(item))
            setCheckList([...emptyArr])
        }
    }

    return featuresWithColors.map((item: any) => (
        <ParentCheckbox
            key={item._id}
            feature={item}
            addIdsHandler={addIdsHandler}
            checkedList={checkedList}
            parentColor={item.color}
            isAdmin={isAdmin}
        />
    ));
}

export default HierarchyCheckboxes