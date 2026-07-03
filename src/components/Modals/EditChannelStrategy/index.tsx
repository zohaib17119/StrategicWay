import { Modal } from 'react-bootstrap'
import Styles from './styles.module.scss'
import Heading from 'src/components/common/Heading';
import SelectOne from 'src/components/common/Form/SelectOne';
import { useState, useEffect } from 'react';
import Button from 'src/components/common/Button';

const EditChannelStrategyModal = ({ 
    opendia, 
    handleClosedia, 
    setOpendia, 
    platform, 
    icon, 
    currentData, 
    onSave 
}) => {
    const [formData, setFormData] = useState({
        primaryAudience: null,
        contentFocus: null,
        postingFrequency: null,
        primaryGoal: null
    });
    const [isLoading, setIsLoading] = useState(false);

    // Initialize form data when modal opens with current data
    useEffect(() => {
        if (opendia && currentData) {
            setFormData({
                primaryAudience: currentData.primaryAudience ? 
                    { label: currentData.primaryAudience, value: currentData.primaryAudience } : null,
                contentFocus: (currentData.contentFocus || currentData.currentFocus) ? 
                    { label: (currentData.contentFocus || currentData.currentFocus), value: (currentData.contentFocus || currentData.currentFocus) } : null,
                postingFrequency: currentData.postingFrequency ? 
                    { label: currentData.postingFrequency, value: currentData.postingFrequency } : null,
                primaryGoal: currentData.primaryGoal ? 
                    { label: currentData.primaryGoal, value: currentData.primaryGoal } : null
            });
        }
    }, [opendia, currentData]);

    const primaryAudienceData = [
        { _id: 'enterprise_decision_makers', label: 'Enterprise Decision Makers', value: 'enterprise_decision_makers' },
        { _id: 'small_business_owners', label: 'Small Business Owners', value: 'small_business_owners' },
        { _id: 'marketing_professionals', label: 'Marketing Professionals', value: 'marketing_professionals' },
        { _id: 'general_consumers', label: 'General Consumers', value: 'general_consumers' },
        { _id: 'industry_professionals', label: 'Industry Professionals', value: 'industry_professionals' },
        { _id: 'students_graduates', label: 'Students & Graduates', value: 'students_graduates' },
    ];

    const contentFocusData = [
        { _id: 'educational', label: 'Educational Content', value: 'educational' },
        { _id: 'product_showcase', label: 'Product Showcase', value: 'product_showcase' },
        { _id: 'brand_storytelling', label: 'Brand Storytelling', value: 'brand_storytelling' },
        { _id: 'industry_news', label: 'Industry News', value: 'industry_news' },
        { _id: 'behind_scenes', label: 'Behind the Scenes', value: 'behind_scenes' },
        { _id: 'user_generated', label: 'User Generated Content', value: 'user_generated' },
        { _id: 'promotional', label: 'Promotional Content', value: 'promotional' },
    ];

    const postingFrequencyData = [
        { _id: 'daily', label: 'Daily', value: 'daily' },
        { _id: '3_times_week', label: '3 times per week', value: '3_times_week' },
        { _id: 'twice_week', label: 'Twice per week', value: 'twice_week' },
        { _id: 'weekly', label: 'Weekly', value: 'weekly' },
        { _id: 'bi_weekly', label: 'Bi-weekly', value: 'bi_weekly' },
        { _id: 'monthly', label: 'Monthly', value: 'monthly' },
    ];

    const primaryGoalData = [
        { _id: 'brand_awareness', label: 'Brand Awareness', value: 'brand_awareness' },
        { _id: 'lead_generation', label: 'Lead Generation', value: 'lead_generation' },
        { _id: 'customer_engagement', label: 'Customer Engagement', value: 'customer_engagement' },
        { _id: 'website_traffic', label: 'Drive Website Traffic', value: 'website_traffic' },
        { _id: 'sales_conversion', label: 'Sales Conversion', value: 'sales_conversion' },
        { _id: 'community_building', label: 'Community Building', value: 'community_building' },
        { _id: 'customer_support', label: 'Customer Support', value: 'customer_support' },
    ];

    const handleSave = async () => {
        try {
            setIsLoading(true);
            
            // Prepare the data for the API call
            const values = {
                primaryAudience: formData.primaryAudience?.label || '',
                contentFocus: formData.contentFocus?.label || '',
                currentFocus: formData.contentFocus?.label || '', // Include both for compatibility
                postingFrequency: formData.postingFrequency?.label || '',
                primaryGoal: formData.primaryGoal?.label || ''
            };

            await onSave(values);
        } catch (error) {
            console.error('Error saving channel strategy:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        // Reset form data
        setFormData({
            primaryAudience: null,
            contentFocus: null,
            postingFrequency: null,
            primaryGoal: null
        });
        handleClosedia();
    };

    const isFormValid = () => {
        return formData.primaryAudience && 
               formData.contentFocus && 
               formData.postingFrequency && 
               formData.primaryGoal;
    };

    return (
        <Modal
            centered
            show={opendia}
            onHide={handleClose}
        >
            <Modal.Header className={`pb-0`} closeButton>
                <Heading label="Edit Channel Strategy" variant="heading3" />
            </Modal.Header>
            <hr className="mb-0 mt-1" />
            <Modal.Body>
                <div>
                    <div className={`${Styles.Workspace_edit_name}`}>
                        <div className='d-flex gap-2'>
                            <span className="c-primary f24">{icon}</span>
                            <Heading
                                customClasses="p-0 mt-2"
                                label={platform}
                                variant="heading4"
                            />
                        </div>
                    </div>
                    
                    <div className={`${Styles.Workspace_edit_name} pt-0`}>
                        <div className="w-100 mt-3">
                            <Heading label="Primary Audience" variant="heading4" className="graphik-medium f16" />
                            <SelectOne
                                value={formData.primaryAudience}
                                options={primaryAudienceData}
                                onChange={(value) => setFormData(prev => ({ ...prev, primaryAudience: value }))}
                                placeholder={"Select Primary Audience"}
                                variant="squared"
                                customClasses="goalDepartment"
                            />
                        </div>

                        <div className="w-100 mt-2">
                            <Heading label="Content Focus" variant="heading4" className="graphik-medium f16" />
                            <SelectOne
                                value={formData.contentFocus}
                                options={contentFocusData}
                                onChange={(value) => setFormData(prev => ({ ...prev, contentFocus: value }))}
                                placeholder={"Select Content Focus"}
                                variant="squared"
                                customClasses="goalDepartment"
                            />
                        </div>

                        <div className="w-100 mt-2">
                            <Heading label="Posting Frequency" variant="heading4" className="graphik-medium f16" />
                            <SelectOne
                                value={formData.postingFrequency}
                                options={postingFrequencyData}
                                onChange={(value) => setFormData(prev => ({ ...prev, postingFrequency: value }))}
                                placeholder={"Select Posting Frequency"}
                                variant="squared"
                                customClasses="goalDepartment"
                            />
                        </div>

                        <div className="w-100 mt-2">
                            <Heading label="Primary Goal" variant="heading4" className="graphik-medium f16" />
                            <SelectOne
                                value={formData.primaryGoal}
                                options={primaryGoalData}
                                onChange={(value) => setFormData(prev => ({ ...prev, primaryGoal: value }))}
                                placeholder={"Select Primary Goal"}
                                variant="squared"
                                customClasses="goalDepartment"
                            />
                        </div>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button 
                    label="Cancel"
                    variant="outlined" 
                    onClick={handleClose}
                    disabled={isLoading}
                />
                <Button  
                    onClick={handleSave}
                    disabled={!isFormValid() || isLoading}
                    label={`${isLoading ? 'Saving...' : 'Save Changes'}`}
                />
            </Modal.Footer>
        </Modal>
    )
}

export default EditChannelStrategyModal