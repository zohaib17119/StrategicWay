import { useEffect, useState } from 'react'
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
import { useDepartment } from 'src/hooks/form/useDepartment';
import { useAuth } from 'src/hooks/useAuth';
import { getDepartmentPluralLabel } from 'src/utils/themeSettings';

const BackupDepartment = () => {
    const { getDeletedDepartments, restoreDepartment, store: { deletedDepartments } } = useDepartment(null);
    const { ThemeSettings } = useAuth();
    const departmentPluralLabel = getDepartmentPluralLabel(ThemeSettings);

    const [selectedDepartments, setSelectedDepartments] = useState([])

    useEffect(() => {
        getDeletedDepartments()
    }, [])

    const handleChecked = (e, Depts) => {
        if (e.target.checked) {
            setSelectedDepartments([...selectedDepartments, Depts?._id])
        } else {
            const newDepts = selectedDepartments.filter((selDepts) => selDepts !== Depts?._id)
            setSelectedDepartments([...newDepts])
        }
    }
    
    const onSubmit = () => {
        if(!selectedDepartments?.length) return
        restoreDepartment(selectedDepartments)
    }


    return (
        <div>
            <Heading label={`Backup ${departmentPluralLabel}`} />
            <ul>
                {
                    deletedDepartments?.length
                        ? deletedDepartments?.map((department) => {
                            return (
                                <li className="py-3 dflexCenter gap-3" key={department?._id}>
                                    <input
                                        type="checkbox" value={department?._id}
                                        name={department._id} id={department._id}
                                        onChange={(e) => handleChecked(e, department)}
                                        className='cursor-pointer'
                                    />
                                    <label htmlFor={department?._id} className="text-capitalize f20 graphik-reg cursor-pointer">
                                        {department?.title}
                                    </label>
                                </li>
                            );
                        })
                        :
                        ""
                }
            </ul>

            <Button type='button' label='Restore' variant='filled' color='primary' onClick={onSubmit} />
        </div>
    )
}

export default BackupDepartment
