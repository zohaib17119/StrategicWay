import { useState } from 'react'
import Button from 'src/components/common/Button';
import QuillEditorComponent from 'src/components/QuillEditorComponent'
import { useCrm } from 'src/hooks/form/useCrm';
import { dateFormatQA } from 'src/utils/date';
import Styles from './styles.module.scss'
import { MdDelete, MdEdit } from 'react-icons/md';

const DealNotesTab = () => {

    const { addCrmDealActivity, deleteCrmDealActivity, getCrmDealActivity, updateCrmDealActivity, store: { crmDeal, dealNotes, status } } = useCrm(null);
    const [NotesDesp, setNotesDesp] = useState('')
    const [ShowNewEditor, setShowNewEditor] = useState(false)
    const [SelectedNote, setSelectedNote] = useState(null)



    const addNotes = async () => {
        if (!NotesDesp.length) return;
        await addCrmDealActivity({
            dealId: crmDeal._id,
            type: "NOTES",
            meta: {
                note: NotesDesp
            }
        }).then(({ payload }) => {
            if (payload?.status === 201) {
                setShowNewEditor(false)
                getCrmDealActivity(crmDeal._id)
                setNotesDesp('')
            }
        })
    };


    const onDelete = async (id: string) => {
        await deleteCrmDealActivity(id).then(({ payload }) => {
            if (payload?.status === 200) {
                getCrmDealActivity(crmDeal._id)
            }
        })
    }


    const onEdit = (id: string, descp: string) => {
        setSelectedNote(id)
        setNotesDesp(descp)
    }

    const onCancelEditNote = () => {
        setSelectedNote(null)
        setNotesDesp('')
    }


    const onSaveEditNote = async () => {
        await updateCrmDealActivity(SelectedNote,
            {
                dealId: crmDeal._id,
                type: "NOTES",
                meta: {
                    note: NotesDesp
                }
            }
        ).then(({ payload }) => {
            if (payload?.statusCode === "10000") {
                onCancelEditNote()
                getCrmDealActivity(crmDeal._id)
            }
        })
    }



    const onCancel = () => {
        setShowNewEditor(false)
        setNotesDesp('')
    }

    
    return (
        <div>
            <div className='d-flex justify-content-end mt-4 py-4'>
                <Button label='+ Create Note' onClick={() => setShowNewEditor(true)} />
            </div>
            {
                ShowNewEditor ?
                    <>
                        <QuillEditorComponent
                            value={NotesDesp}
                            setValue={setNotesDesp}
                            customClass='mt-1'
                            placeholder='Notes...'
                        />
                        <div className='d-flex justify-content-end mt-4'>
                            <Button
                                type='button'
                                label='Cancel'
                                variant='transparent'
                                color='black'
                                className='c-red'
                                onClick={onCancel}
                                disable={status === "pending"}
                            />
                            <Button
                                type='button'
                                label='Save'
                                onClick={addNotes}
                                disable={status === "pending"}
                                isLoading={status === "pending"}
                            />
                        </div>
                    </>
                    :
                    ''
            }
            <div>
                {
                    dealNotes.length ?
                        dealNotes.map((note) => {
                            return (
                                <div key={note._id} className={`${Styles.notePreview} my-4 p-4`}>
                                    <div className='dflexCenter justify-content-end gap-4'>
                                        <p className='graphik-reg f14'>{dateFormatQA(note.createdAt.toString())} </p>
                                        <div className='dflexCenter gap-2'>
                                            <span className='f24 cursor-pointer' onClick={() => onDelete(note._id)}><MdDelete /></span>
                                            <span className='f24 cursor-pointer' onClick={() => onEdit(note._id, note?.meta?.note)} ><MdEdit /></span>
                                        </div>
                                    </div>
                                    {
                                        SelectedNote === note?._id ?
                                            <div style={{ backgroundColor: '#fff' }} className='p-3 mt-2'>
                                                <QuillEditorComponent
                                                    value={NotesDesp}
                                                    setValue={setNotesDesp}
                                                    customClass='mt-1'
                                                    placeholder='Notes...'
                                                />
                                                <div className='d-flex justify-content-end mt-4'>
                                                    <Button
                                                        type='button'
                                                        label='Cancel'
                                                        variant='transparent'
                                                        color='black'
                                                        className='c-red'
                                                        onClick={onCancelEditNote}
                                                        disable={status === "pending"}
                                                    />
                                                    <Button
                                                        type='button'
                                                        label='Save'
                                                        onClick={onSaveEditNote}
                                                        disable={status === "pending"}
                                                        isLoading={status === "pending"}
                                                    />
                                                </div>
                                            </div>
                                            :
                                            <div className={`${Styles.noteHtmlContent} mt-2 graphik-reg`}>
                                                <div dangerouslySetInnerHTML={{ __html: note?.meta?.note }} />
                                            </div>
                                    }
                                </div>
                            )
                        })
                        :
                        ''
                }
            </div>

        </div>
    )
}

export default DealNotesTab