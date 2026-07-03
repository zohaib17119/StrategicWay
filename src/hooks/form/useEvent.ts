// ** Store Imports
import { useDispatch, useSelector } from "react-redux";
// ** Types import
import { RootState, AppDispatch } from "../../store";

// ** Actions Imports
import {
  fetchAllAction,
  eventAction,
  joinEventAction,
  createEventAction,
  addEventToCalenderAction,
  addEventTypeAction,
  fetchAllEventTypesAction,
  fetchOneEventTypeAction,
  updateEventTypeAction,
  deleteEventTypeAction,
  deleteEventAction,
  updateEventAction,
  fetchTodaysAction
} from "src/store/apps/event/index";

import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { useForm } from "react-hook-form";
import { EventStatus, EventType, eventSchema } from "src/schema/event";
import { IEvent, IEventTypeForm } from "src/types/event";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";


const defaultValues: IEvent = {
  _id: "",
  type: "EVENT",
  title: "",
  description: "",
  meta: {
    //   {
    status: EventStatus.UPCOMING,
    type: EventType.PUBLIC,
  },
}

export const useEvent = (serviceId: string | null) => {

  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: RootState) => state.Event);
  const navigate = useNavigate();

  const eventForm = useForm({
    defaultValues,
    mode: "onChange",
    resolver: yupResolver(eventSchema.create),
  });


  const eventTypeForm = useForm({
    mode: "onChange",
    resolver: yupResolver(eventSchema.eventTypeForm),
  });


  useMemo(() => {
    if (serviceId && store?.eventType?._id) {
      eventTypeForm.setValue('title', store?.eventType?.title)
    }
  }, [serviceId, store?.eventType])

  const getEvents = async (query: any) => {
    return dispatch(fetchAllAction(query))
  }
  const getTodaysEvents = async () => {
    return dispatch(fetchTodaysAction({}))
  }

  const getEventDetail = async (eventId) => {
    dispatch(eventAction(eventId))
  }
  const joinEvent = async (eventId) => {
    dispatch(joinEventAction(eventId)).then(({ payload }) => {
      if (payload.statusCode !== '10000') {
        // navigate('/events')
      }
    })
  }

  const createEvent = async (data: any) => {
    return dispatch(createEventAction({ ...data }))
  }

  const addEventToCalender = async (eventId: string) => {
    dispatch(addEventToCalenderAction(eventId))
  }


  //---> EVENT TYPES APIS <---//

  const addEventType = async (data: IEventTypeForm) => {
    dispatch(addEventTypeAction({ ...data })).then(() => {
      dispatch(fetchAllEventTypesAction('query'))
    })
  }

  const getEventTypes = async () => {
    return dispatch(fetchAllEventTypesAction('query'))
  }




  const getEventTypeById = async (id: string) => {
    dispatch(fetchOneEventTypeAction(id))
  }


  const updateEventType = async (id: string, data: IEventTypeForm) => {
    dispatch(updateEventTypeAction({ id, data }))
      .then(() => {
        try {
          dispatch(fetchAllEventTypesAction('query'))
        } catch (error) {
          console.log('============Department API_ERROR===============');
        }
      })
  }





  const deleteEventType = async (id: string) => {
    dispatch(deleteEventTypeAction(id))
      .then(({ payload }: any) => {
        try {
          dispatch(fetchAllEventTypesAction('query'))
        } catch (error) {
          console.log('============Department API_ERROR===============');
        }
      })
  }


  const deletePost = async (id: string) => {
    dispatch(deleteEventAction(id))
      .then(({ payload }: any) => {
        try {
          getEvents(`month=${new Date().getMonth() + 1}&year=${new Date().getFullYear()}`)
        } catch (error) {
          console.log('============Department API_ERROR===============');
        }
      })
  }

  const updateEvent = async (id: string, data: any) => {
    return dispatch(updateEventAction({ id, data }))
  }

  return {
    store,
    getEvents,
    getEventDetail,
    joinEvent,
    eventForm,
    createEvent,
    updateEvent,

    addEventToCalender,

    // Event Type APIs 
    eventTypeForm,
    addEventType,
    updateEventType,
    getEventTypes,
    getEventTypeById,
    deleteEventType,

    deletePost,
    getTodaysEvents

  };
};
