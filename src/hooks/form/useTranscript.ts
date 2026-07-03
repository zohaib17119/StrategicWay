import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchTranscriptAction, addTranscriptAction, updateTranscriptAction } from '../../store/apps/transcript';

export const useTranscript = () => {
  const dispatch = useDispatch<AppDispatch>();
  const transcriptStore = useSelector((state: RootState) => state.transcript);

  const getTranscriptById = async (id: string) => {
    dispatch(fetchTranscriptAction(id));
  };

  const addTranscript = async (data: any) => {
    dispatch(addTranscriptAction(data));
  };

  const updateTranscript = async (id: string, data: any) => {
    dispatch(updateTranscriptAction({ id, data }));
  };

  return {
    transcriptStore,
    getTranscriptById,
    addTranscript,
    updateTranscript
  };
};
