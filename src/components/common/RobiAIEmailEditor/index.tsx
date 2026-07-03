import { Editor } from '@tinymce/tinymce-react';
import Styles from './styles.module.scss'
import { useRef, useState } from 'react';
import { useCrm } from 'src/hooks/form/useCrm';
import { toast } from 'react-toastify';
import { uploadToS3 } from 'src/utils/s3';
import CommonModal from 'src/components/Modals/CommonModal';
import { RxCross2 } from 'react-icons/rx';
import Button from '../Button';
import FileUploader from '../Form/FileUploader';
import { HiMiniXMark } from 'react-icons/hi2';
import { IoAttachOutline } from 'react-icons/io5';
import { audioTypes, imageTypes, pdfTypes, sheetsTypes, videoTypes } from 'src/utils/fileextenions';
import { fileToBase64 } from 'src/utils/file';

// FILE ICONS IMPORT
const sheetIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const mp4Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
const pdfIconNew = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'

interface IRobiAIEmailEditor {
    from?: string
    to?: string;
    emailBody?: {
        subject: string,
        body: string
    }
    setEmailBody?: any
    callback?: () => void
    contactId?: string,
    disableBtn?: boolean
    isReply?: boolean
}

function RobiAIEmailEditor({ emailBody, setEmailBody, callback,isReply, disableBtn = false, ...props }: IRobiAIEmailEditor) {

    const editorRef = useRef(null);

    const { addCrmActivity, store: { contact } } = useCrm(null);
    const [ShowUploadFileModal, setShowUploadFileModal] = useState(false)
    const [uploadedFile, setUploadedFile] = useState([]);
    const [UploadedFilesWithIcon, setUploadedFilesWithIcon] = useState([]);
    

    const sendEmailThroughGmail = async () => {
        if (!emailBody.subject) return toast.error("Subject is required")
        const body = editorRef.current.getContent()

        // Convert uploaded files to base64
        const attachments = await Promise.all(
            uploadedFile.map(file => fileToBase64(file))
        );
        await addCrmActivity({
            contactId: props?.contactId || contact._id,
            type: "EMAIL",
            meta: {
                from: props.from,
                emailBody: body,
                subject: emailBody.subject,
                to: props.to,
                attachments
            }
        }).then(() => {
            callback()
        })
    };

    const handleCancel = () => {
        setShowUploadFileModal(false)
        setUploadedFile([])
        setUploadedFilesWithIcon([])
    }


    const handleFiles = (event) => {
        const files: any = Array.from(event.target.files);
    
        const existingNames = new Set(uploadedFile.map(file => file.name + file.size));
    
        const newUniqueFiles = files.filter(file => {
            const key = file.name + file.size;
            if (existingNames.has(key)) return false;
            existingNames.add(key);
            return true;
        });
    
        // Update uploaded files state
        setUploadedFile(prev => [...prev, ...newUniqueFiles]);
    
        // Icon mapping
        const newResults = newUniqueFiles.map((file) => {
            const fileNameParts = file.name.split('.');
            const extension = fileNameParts.pop().toLowerCase();
            
            let fileSize = "";
            if (file.size < 1024) {
                fileSize = file.size + " B";
            } else if (file.size < 1024 * 1024) {
                fileSize = (file.size / 1024).toFixed(1) + " KB";
            } else {
                fileSize = (file.size / (1024 * 1024)).toFixed(1) + " MB";
            }
    
            let icon;
            if (imageTypes.includes(extension)) {
                icon = URL.createObjectURL(file);
            } else if (audioTypes.includes(extension)) {
                icon = mp3Icon;
            } else if (videoTypes.includes(extension)) {
                icon = mp4Icon;
            } else if (sheetsTypes.includes(extension)) {
                icon = sheetIcon;
            } else if (pdfTypes.includes(extension)) {
                icon = pdfIconNew;
            } else {
                icon = docsIcon;
            }
    
            return { name: file.name, icon, size: fileSize };
        });
    
        setUploadedFilesWithIcon(prev => [...prev, ...newResults]);
    };
    

    const handleRemoveFile = (file: any) => {
        const filterblobImages = UploadedFilesWithIcon?.filter((el) => el?.name !== file?.name)
        const filterAPiImages = uploadedFile?.filter((el) => el?.name !== file?.name)
        setUploadedFilesWithIcon(filterblobImages)
        setUploadedFile(filterAPiImages)
    }

    return (
        <div className={Styles.RobiAIEmailEditorMain}>
            <div className='dflexCenter my-2'>
                <label className={`f16 graphik-reg ${Styles.editorFormLabel}`}>From</label>
                <input type='email' className={`f16 graphik-reg ${Styles.editorTopInp}`} value={props?.from} disabled={props?.from?.length ? true : false} />
            </div>
            <div className='dflexCenter my-2'>
                <label className={`f16 graphik-reg ${Styles.editorFormLabel}`}>To</label>
                <input type='email' className={`f16 graphik-reg ${Styles.editorTopInp}`} value={props?.to} disabled={props?.to?.length ? true : false} />
            </div>
            <div className='dflexCenter my-2'>
                <label className={`f16 graphik-reg ${Styles.editorFormLabel}`}>Subject</label>
                <input type='email' className={`f16 graphik-reg ${Styles.editorTopInp}`} value={emailBody?.subject || ""} onChange={(e) => setEmailBody({ ...emailBody, subject: e.target.value })} />
            </div>
            <div className='mt-4 pt-4'>
                <Editor
                    apiKey={import.meta.env.VITE_ROBI_TINY_EDITOR_API_KEY}
                    onInit={(evt, editor) => (editorRef.current = editor)}

                    init={{
                        setup(editor) {
                            editor.ui.registry.addButton("addAttachments", {
                                text: "Attachments",
                                onAction: (_) => {
                                    setShowUploadFileModal(true)
                                },
                            });
                        },
                        plugins: 'advcode advtemplate autocorrect autoresize editimage emoticons image inlinecss link linkchecker lists markdown mergetags powerpaste tinymcespellchecker',
                        menubar: false,
                        statusbar: false,
                        min_height: 300,
                        max_height: 500,
                        autoresize_bottom_margin: 20,
                        toolbar: 'undo redo | spellchecker | formatgroup | link emoticons image inserttemplate mergetags | code | addAttachments',
                        toolbar_groups: {
                            formatgroup: {
                                icon: 'format',
                                tooltip: 'Formatting',
                                items: 'blocks fontfamily fontsize | bold italic underline strikethrough forecolor | align bullist numlist outdent indent blockquote'
                            }
                        },
                        toolbar_location: 'bottom',
                        advcode_inline: true,
                        font_size_formats: "8px 10px 12px 14px 18px 24px 36px",
                        formats: {
                            h1: { block: 'h1' },
                            h2: { block: 'h2' },
                            p: [
                                { block: 'p' },
                                { selector: 'p' }
                            ],
                            small: { block: 'small', styles: { fontSize: '12px', color: '#aaaaaa' } }
                        },
                        block_formats: 'Normal=p; Heading=h1; Sub heading=h2; Small=small',
                        forced_root_block: 'p',
                        forced_root_block_attrs: { 'style': 'font-size: 14px; font-family: helvetica, arial, sans-serif;' },
                        spellchecker_active: false,
                        powerpaste_word_import: 'clean',
                        powerpaste_googledocs_import: 'clean',
                        powerpaste_html_import: 'clean',
                        mergetags_list: [
                            {
                                title: "Lead",
                                menu: [{
                                    value: 'Lead.FirstName',
                                    title: 'Lead First Name'
                                },
                                {
                                    value: 'Lead.LastName',
                                    title: 'Lead Last Name'
                                },
                                {
                                    value: 'Lead.Organization',
                                    title: 'Lead Organization'
                                },
                                {
                                    value: 'Lead.Email',
                                    title: 'Lead Email'
                                }
                                ]
                            },
                            {
                                title: "Sender",
                                menu: [{
                                    value: 'Sender.FirstName',
                                    title: 'Sender First Name'
                                },
                                {
                                    value: 'Sender.LastName',
                                    title: 'Sender Last Name'
                                },
                                {
                                    value: 'Sender.Organization',
                                    title: 'Sender Organization'
                                },
                                {
                                    value: 'Sender.Email',
                                    title: 'Sender Email'
                                }
                                ]
                            },
                            {
                                title: 'Subscription',
                                menu: [{
                                    value: 'Subscription.UnsubscribeLink',
                                    title: 'Unsubscribe Link'
                                },
                                {
                                    value: 'Subscription.Preferences',
                                    title: 'Subscription Preferences'
                                }
                                ]
                            }
                        ],
                        advtemplate_templates: isReply ? [] : 
                        [
                            {
                                title: 'Outbound email',
                                content: '<p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Hi {{Lead.FirstName}},</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">My name is {{Sender.FirstName}} with {{Sender.Organization}}.</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">We help companies just like yours securely store data in the cloud. I wanted to learn how you handle data storage at {{Lead.Organization}} and show you some of the exciting technology we&quot;re working on.</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Are you available for a quick call tomorrow afternoon?</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">{{Sender.FirstName}}</p>'
                            },
                            {
                                title: 'Follow-up email',
                                content: '<p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Hi {{Lead.FirstName}},</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Thank you for taking the time to explore a potential partnership today! It felt like our product could help you solve some of the issues that you&rsquo;re having within {{Lead.Organization}}, especially in these areas:</p><ul><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">The offsite data warehouse will allow you to guarantee business continuity</li><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Metered usage will ensure you only pay for what you consume</li><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Level III security protocols will mean you will meet security requirements for your jurisdiction</li></ul><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">I understand that now you will discuss and agree internally on the next step. Please let me know if you have any questions or if there is anything I can do to help. If not, I&rsquo;ll talk to you next week.</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Best,<br>{{Sender.FirstName}}</p>'
                            }
                        ],
                        content_style: `
                        body {
                            font-family: -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Helvetica, Arial, sans-serif;
                            font-size: 14px;
                            line-height: 1.5rem;
                        }
                
                        h1 {
                            font-size: 24px;
                        }
                
                        h2 {
                            font-size: 18px;
                        }
                    `,
                        file_picker_callback: (cb, value, meta) => {
                            const input = document.createElement('input');
                            input.setAttribute('type', 'file');
                            input.setAttribute('accept', 'image/*, .pdf, .doc, .docx, .txt, .xls, .xlsx');

                            input.addEventListener('change', async (e) => {
                                const target = e.target as HTMLInputElement; // Cast the target to HTMLInputElement
                                const file = target?.files?.[0];

                                if (!file) {
                                    console.error('No file selected');
                                    return;
                                }

                                try {
                                    // Upload the image to Azure (or S3) and get the URL
                                    const { data } = await uploadToS3(file); // Pass the file directly
                                    const imageUrl = data.source; // The URL returned from your upload function

                                    // Now insert the image into TinyMCE editor using the URL
                                    cb(imageUrl, { title: file.name });
                                } catch (error) {
                                    console.error('Error uploading file to S3/Azure:', error);
                                }
                            });

                            input.click();
                        }
                    }}
                    initialValue={isReply ? '' :'<p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Hi {{Lead.FirstName}},</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Thank you for taking the time to explore a potential partnership today! It felt like our product could help you solve some of the issues that you&rsquo;re having within {{Lead.Organization}}, especially in these areas:</p><ul><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">The offsite data warehouse will allow you to guarantee business continuity</li><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Metered usage will ensure you only pay for what you consume</li><li style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Level III security protocols will mean you will meet security requirements for your jurisdiction</li></ul><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">I understand that now you will discuss and agree internally on the next step. Please let me know if you have any questions or if there is anything I can do to help. If not, I&rsquo;ll talk to you next week.</p><p style="font-size: 14px; font-family: helvetica, arial, sans-serif;">Best,<br>{{Sender.FirstName}}</p>'}
                />
            </div>

            {/* Gmail-like Attachment Display */}
            {UploadedFilesWithIcon.length > 0 && (
                <div className={Styles.attachmentsContainer}>
                    <div className={Styles.attachmentDivider}>
                        <div className={Styles.dividerLine}></div>
                        <div className={Styles.attachmentLabel}>
                            <IoAttachOutline />
                            {UploadedFilesWithIcon.length} {UploadedFilesWithIcon.length === 1 ? 'attachment' : 'attachments'}
                        </div>
                        <div className={Styles.dividerLine}></div>
                    </div>
                    <div className={Styles.attachmentsList}>
                        {UploadedFilesWithIcon.map((file, index) => (
                            <div key={index} className={Styles.attachmentItem}>
                                <div className={Styles.attachmentContent}>
                                    <img fetchPriority="high" decoding="async"src={file.icon} alt={file.name} className={Styles.attachmentIcon} />
                                    <div className={Styles.attachmentDetails}>
                                        <div className={Styles.attachmentName}>{file.name}</div>
                                        <div className={Styles.attachmentSize}>{file.size}</div>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => handleRemoveFile(file)} 
                                    className={Styles.attachmentRemove} 
                                    aria-label="Remove attachment"
                                >
                                    <HiMiniXMark />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className='d-flex justify-content-end mt-4'>
                <button className={Styles.sendBtn} onClick={sendEmailThroughGmail} disabled={disableBtn}>Send</button>
            </div>

            <CommonModal
                show={ShowUploadFileModal}
                setShow={(e) => {
                    setShowUploadFileModal(e)
                }}
                Component={<>
                    <div className='dflexCenter justify-content-between'>
                        <p className='f28 graphik-medium'>Upload Files</p>
                        <span className='c-gray cursor-pointer' onClick={handleCancel}> <RxCross2 /> </span>
                    </div>
                    <div>
                        <FileUploader
                            getUploadedFile={(e) => {
                                handleFiles(e)
                            }}
                            multiple={true}
                        />
                            {
                            UploadedFilesWithIcon?.length > 0 && (
                            <div className={Styles.modalAttachmentsList}>
                            {
                                UploadedFilesWithIcon?.map((file, index) => (
                                    <div key={index} className={Styles.modalAttachmentItem}>
                                        <div className="dflexCenter align-items-center gap-2">
                                            <img fetchPriority="high" decoding="async"src={file?.icon} alt='icon' className={Styles.modalAttachmentIcon} />
                                            <p className={Styles.modalAttachmentName}>{file?.name}</p>
                                            <span 
                                                onClick={() => handleRemoveFile(file)} 
                                                className={Styles.modalAttachmentRemove}
                                            >
                                                <HiMiniXMark />
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className={Styles.modalActions}>
                            <Button label='Attach Files' onClick={() => setShowUploadFileModal(false)} />
                        </div>
                    </div>
                </>}
                size="w-800"
            />
        </div>
    );
}

export default RobiAIEmailEditor;