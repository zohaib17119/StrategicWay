import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import './CreateCampaign.css';
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button';
import { createAdCampaign } from 'src/utils/FacebookAdsFunc';
import { getDomainConfig } from 'src/config/domain.config';

// Validation Schema
const campaignSchema = yup.object().shape({
    campaignName: yup.string().required('Campaign name is required').min(3, 'Minimum 3 characters'),
    budget: yup.number().required('Budget is required').min(1, 'Budget must be at least $1').typeError('Budget must be a number'),
    objectives: yup.array().min(1, 'Select at least one objective'),
    specialAdCategory: yup.boolean(),
    audienceType: yup.string().required('Please select an audience type'),
    euTargeting: yup.boolean(),
});

interface CreateCampaignProps {
    adAccountId: string;
    onCancel?: () => void;
    onSuccess?: (campaignId: string) => void;
    onNext?: (campaignData: any) => void;
}

type CampaignFormData = {
    campaignName: string;
    budget: number;
    objectives: string[];
    specialAdCategory: boolean;
    audienceType: string;
    euTargeting: boolean;
};

const CreateCampaign: React.FC<CreateCampaignProps> = ({ 
    adAccountId, 
    onCancel,
    onNext,
    onSuccess 
}) => {
    const [loading, setLoading] = useState(false);
    const [selectedObjectives, setSelectedObjectives] = useState<string[]>(['OUTCOME_AWARENESS']);

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<CampaignFormData>({
        resolver: yupResolver(campaignSchema),
        defaultValues: {
            campaignName: '',
            budget: 15000,
            objectives: ['OUTCOME_AWARENESS'],
            specialAdCategory: false,
            audienceType: 'custom',
            euTargeting: false,
        }
    });

    const handleObjectiveToggle = (objective: string) => {
        const updated = selectedObjectives.includes(objective)
            ? selectedObjectives.filter(obj => obj !== objective)
            : [...selectedObjectives, objective];
        
        setSelectedObjectives(updated);
        setValue('objectives', updated);
    };

    const onSubmit = async (data: CampaignFormData) => {
        setLoading(true);
        try {
            // Determine primary objective (API takes one)
            const primaryObjective = data.objectives[0];
            
            // Determine special ad categories
            const specialAdCategories = data.specialAdCategory ? ['EMPLOYMENT'] : [];

            // Convert budget to cents
            const dailyBudget = Math.round(data.budget * 100);

            const campaignData = {
                name: data.campaignName,
                objective: primaryObjective,
                status: 'PAUSED',
                special_ad_categories: specialAdCategories,
                daily_budget: dailyBudget
            };

            // Instead of creating via API, we move to the next step to collect posts
            if (onNext) {
                onNext(campaignData);
            }

        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || 'Failed to process campaign data');
            console.error('Campaign Data Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-campaign-container">
            {/* Header */}
            <div className="campaign-header">
                <Heading label="Create New Campaign" variant="heading1" className="campaign-title" />
            </div>

            {/* File Types & Platforms Selector */}
            {/* <div className="campaign-selectors">
                <div className="selector-group">
                    <label className="selector-label">Select File Types:</label>
                    <div className="file-types">
                        <button type="button" className="file-type-btn active">
                            <i className="bi bi-image"></i>
                        </button>
                        <button type="button" className="file-type-btn active">
                            <i className="bi bi-play-circle"></i>
                        </button>
                        <button type="button" className="file-type-btn active">
                            <i className="bi bi-file-earmark-text"></i>
                        </button>
                    </div>
                </div>

                <div className="selector-group">
                    <label className="selector-label">Select Platforms:</label>
                    <div className="platforms">
                        <button type="button" className="platform-btn">
                            <i className="bi bi-linkedin"></i>
                        </button>
                        <button type="button" className="platform-btn">
                            <i className="bi bi-twitter-x"></i>
                        </button>
                        <button type="button" className="platform-btn active">
                            <i className="bi bi-instagram"></i>
                        </button>
                        <button type="button" className="platform-btn">
                            <i className="bi bi-threads"></i>
                        </button>
                        <button type="button" className="platform-btn">
                            <i className="bi bi-youtube"></i>
                        </button>
                        <button type="button" className="platform-btn active">
                            <i className="bi bi-facebook"></i>
                        </button>
                        <button type="button" className="platform-btn">
                            <i className="bi bi-tiktok"></i>
                        </button>
                        <button type="button" className="platform-btn">
                            <i className="bi bi-pinterest"></i>
                        </button>
                    </div>
                </div>
            </div> */}

            {/* Campaign Type Badge */}
            <div className="campaign-type-badge">
                <i className="bi bi-briefcase"></i>
                <span>Recruiting Campaign</span>
            </div>

            {/* Campaign Templates */}
            <div className="campaign-templates">
                <button type="button" className="template-btn active">Ad Campaign</button>
                <button type="button" className="template-btn">Recognition Stories</button>
                <button type="button" className="template-btn">Recruitment Campaign</button>
                <button type="button" className="template-btn">Image + Quote</button>
            </div>

            {/* Meta Campaign Settings Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="campaign-form">
                <h2 className="form-section-title">Meta Campaign Settings</h2>

                {/* Campaign Name & Budget Row */}
                <div className="form-row">
                    <div className="form-field">
                        <label className="field-label">Campaign Name</label>
                        <input 
                            type="text" 
                            className={`field-input ${errors.campaignName ? 'error' : ''}`}
                            placeholder={`e.g., ${getDomainConfig().brandName} Recruiting Campaign`}
                            {...register('campaignName')}
                        />
                        {errors.campaignName && (
                            <span className="field-error">{errors.campaignName.message}</span>
                        )}
                    </div>

                    <div className="form-field">
                        <label className="field-label">Budget</label>
                        <input 
                            type="number" 
                            className={`field-input ${errors.budget ? 'error' : ''}`}
                            placeholder="15000"
                            {...register('budget')}
                        />
                        {errors.budget && (
                            <span className="field-error">{errors.budget.message}</span>
                        )}
                    </div>
                </div>

                {/* Campaign Objective */}
                <div className="form-field">
                    <label className="field-label">Campaign Objective</label>
                    <div className="checkbox-group">
                        {[
                            { value: 'OUTCOME_TRAFFIC', label: 'Traffic' },
                            { value: 'OUTCOME_ENGAGEMENT', label: 'Engagement' },
                            { value: 'OUTCOME_AWARENESS', label: 'Awareness' },
                            { value: 'OUTCOME_LEADS', label: 'Leads' },
                            { value: 'OUTCOME_SALES', label: 'Sales' },
                        ].map(objective => (
                            <label key={objective.value} className="checkbox-label">
                                <input 
                                    type="checkbox"
                                    checked={selectedObjectives.includes(objective.value)}
                                    onChange={() => handleObjectiveToggle(objective.value)}
                                    className="checkbox-input"
                                />
                                <span className="checkbox-custom"></span>
                                <span className="checkbox-text">{objective.label}</span>
                            </label>
                        ))}
                    </div>
                    {errors.objectives && (
                        <span className="field-error">{errors.objectives.message}</span>
                    )}
                </div>

                {/* Special Ad Category */}
                <div className="form-field">
                    <label className="radio-label">
                        <input 
                            type="checkbox"
                            {...register('specialAdCategory')}
                            className="checkbox-input"
                        />
                        <span className="checkbox-custom"></span>
                        <span className="radio-text">
                            Yes, my ad relates to financial products and services, employment, or housing
                        </span>
                    </label>
                </div>

                {/* Audience */}
                <div className="form-field">
                    <label className="field-label">Audience</label>
                    <div className="radio-group">
                        {[
                            { value: 'build', label: 'Build your own audience' },
                            { value: 'saved', label: 'Use saved audience' },
                            { value: 'custom', label: 'Use custom or lookalike audiences' },
                        ].map(audience => (
                            <label key={audience.value} className="radio-label">
                                <input 
                                    type="radio"
                                    value={audience.value}
                                    {...register('audienceType')}
                                    className="radio-input"
                                />
                                <span className="radio-custom"></span>
                                <span className="radio-text">{audience.label}</span>
                            </label>
                        ))}
                    </div>
                    {errors.audienceType && (
                        <span className="field-error">{errors.audienceType.message}</span>
                    )}
                </div>

                {/* EU Targeting */}
                <div className="form-field">
                    <label className="radio-label">
                        <input 
                            type="checkbox"
                            {...register('euTargeting')}
                            className="checkbox-input"
                        />
                        <span className="checkbox-custom"></span>
                        <span className="radio-text">
                            Yes, my ads target audiences in the EU
                        </span>
                    </label>
                </div>

                {/* Action Buttons */}
                <div className="form-actions">
                    {onCancel && (
                        <Button 
                            label="Cancel" 
                            onClick={onCancel} 
                            variant="outline" 
                            size="medium"
                        />
                    )}
                    <Button 
                        label={loading ? 'Processing...' : 'Next'} 
                        type="submit"
                        variant="primary" 
                        size="medium"
                        disabled={loading}
                    />
                </div>
            </form>
        </div>
    );
};

export default CreateCampaign;
