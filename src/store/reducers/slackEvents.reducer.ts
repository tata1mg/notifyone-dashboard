import * as types from '../constants';

const initialState = {
  loading: false,
  error: '',
  slack_templates: [] as any[],
  slack_id_templates: [] as any[],
  total_count: 0,
  loadingPreview: false,
  slack_previews: '',
};

const slackEventsReducer = (
  state = initialState,
  action: { type: string; payload?: any }
): typeof initialState => {
  switch (action.type) {
    case types.FETCH_SLACK_EVENTS_REQUEST:
      return { ...state, loading: true };
    case types.FETCH_SLACK_EVENTS_SUCCESS:
      return { ...state, loading: false, slack_templates: action.payload };
    case types.FETCH_SLACK_EVENTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case types.FETCH_SLACK_TEMPLATES_SUCCESS:
      return {
        ...state,
        slack_id_templates: action.payload,
        total_count: action.payload.length,
      };
    case types.PREVIEW_SLACK_EVENTS_REQUEST:
      return { ...state, loadingPreview: true, slack_previews: '', error: '' };
    case types.PREVIEW_SLACK_EVENTS_SUCCESS:
      return {
        ...state,
        loadingPreview: false,
        slack_previews: action.payload,
      };
    case types.PREVIEW_SLACK_EVENTS_FAILURE:
      return { ...state, loadingPreview: false, error: action.payload };
    case types.UPDATE_SLACK_EVENTS_REQUEST:
      return { ...state, loading: true, slack_templates: [] };
    case types.UPDATE_SLACK_EVENTS_SUCCESS:
      return { ...state, loading: false };
    case types.UPDATE_SLACK_EVENTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default slackEventsReducer;
