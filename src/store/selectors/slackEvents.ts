import { COMMUNICATION_TYPE } from 'src/common/constants';
import { RootState } from '../index';

export const getSlackEvents = (state: RootState) =>
  state.slackEvents.slack_templates.map((template: any) => ({
    ...template,
    event_type: COMMUNICATION_TYPE.Slack,
    key: template.event_name,
  }));
