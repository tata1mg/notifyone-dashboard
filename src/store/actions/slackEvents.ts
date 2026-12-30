import axios from 'axios';
import { toast } from 'react-toastify';

import AppConfig from 'src/common/appConfig';
import { COMMUNICATION_TYPE } from 'src/common/constants';

import * as types from '../constants';
import {
  addToCurrentEvent,
  removeToCurrentEvent,
  switchCurrentEventLoading,
} from './currentEvents';

type Dispatch = (action: any) => any;

const errorMessage = (error: any) =>
  error?.response?.data?.error?.message || 'Something went wrong';

/** Names of all events with a Slack template, for the search box. */
export const fetchSlackEventDetails = () => (dispatch: Dispatch) => {
  axios
    .get(`${AppConfig.serverDomain}/events?channel=slack`)
    .then((response: any) =>
      dispatch({
        type: types.FETCH_SLACK_TEMPLATES_SUCCESS,
        payload: response?.data?.data?.slack || [],
      })
    )
    .catch((error: any) =>
      toast.error(`Fetching Slack templates failed, ${errorMessage(error)}`)
    );
};

/** One page of the Slack templates. */
export const fetchSlackEvents =
  (size: number, start: number) => (dispatch: Dispatch) => {
    dispatch({ type: types.FETCH_SLACK_EVENTS_REQUEST });
    axios
      .get(
        `${AppConfig.serverDomain}/events?channel=slack&size=${size}&start=${start}`
      )
      .then((response: any) =>
        dispatch({
          type: types.FETCH_SLACK_EVENTS_SUCCESS,
          payload: response?.data?.data?.slack || [],
        })
      )
      .catch((error: any) => {
        toast.error(`Failed to fetch Slack events, ${errorMessage(error)}`);
        dispatch({
          type: types.FETCH_SLACK_EVENTS_FAILURE,
          payload: errorMessage(error),
        });
      });
  };

export const fetchCurrentSlackEvent = (id: number) => (dispatch: Dispatch) => {
  dispatch(switchCurrentEventLoading(true));
  axios
    .get(`${AppConfig.serverDomain}/event/${id}?channel=slack`)
    .then((response: any) => {
      dispatch(
        addToCurrentEvent({
          ...response.data.data.slack,
          event_type: COMMUNICATION_TYPE.Slack,
        })
      );
      dispatch(switchCurrentEventLoading(false));
    })
    .catch((error: any) => {
      dispatch(addToCurrentEvent(null));
      dispatch(switchCurrentEventLoading(false));
      toast.error(
        `Failed to fetch template for this ID ${errorMessage(error)}`
      );
    });
};

export const updateSlackEvent =
  (eventDetails: any, data: any, redirect: string, navigate: any) =>
  (dispatch: Dispatch) => {
    dispatch({ type: types.UPDATE_SLACK_EVENTS_REQUEST });
    axios
      .put(`${AppConfig.serverDomain}/slack/template`, {
        id: eventDetails.id,
        app_name: eventDetails.app_name,
        event_name: eventDetails.event_name,
        triggers_limit: eventDetails.triggers_limit,
        content: eventDetails.event_text,
        event_id: eventDetails.event_id,
        data,
      })
      .then(() => {
        toast.success('Slack Event Updated');
        dispatch({ type: types.UPDATE_SLACK_EVENTS_SUCCESS });
        dispatch(removeToCurrentEvent());
        navigate(`/templates${redirect}`);
      })
      .catch((error: any) => {
        toast.error(`Slack Event Update Failed ${errorMessage(error)}`);
        dispatch({
          type: types.UPDATE_SLACK_EVENTS_FAILURE,
          payload: errorMessage(error),
        });
      });
  };

export const previewSlackEvent =
  (eventDetails: any, data: any) => (dispatch: Dispatch) => {
    dispatch({ type: types.PREVIEW_SLACK_EVENTS_REQUEST });
    axios
      .post(`${AppConfig.serverDomain}/slack/template/preview`, {
        content: eventDetails.event_text,
        data,
      })
      .then((response: any) =>
        dispatch({
          type: types.PREVIEW_SLACK_EVENTS_SUCCESS,
          payload: response.data?.data,
        })
      )
      .catch((error: any) => {
        toast.error(errorMessage(error));
        dispatch({
          type: types.PREVIEW_SLACK_EVENTS_FAILURE,
          payload: errorMessage(error),
        });
      });
  };
