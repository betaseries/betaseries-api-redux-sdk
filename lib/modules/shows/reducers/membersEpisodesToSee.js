import _reduce from 'lodash/reduce';
import BetaSeries from '../../../betaseries';
import constants from '../constants';
import arrayToID from '../../../utils/func/arrayToID';
import unique from '../../../utils/func/unique';

const initialState = {};

/**
 * List episodes to see of the member
 *
 * **Actions listened**:
 *
 *  * `FETCH_EPISODES_LIST`
 *  * `MARK_EPISODE_AS_HIDDEN`
 *
 * @alias module:Shows.membersEpisodesToSee
 * @category reducers
 *
 * @example
 * // get reducer
 * BetaSeries.getReducer('shows', 'membersEpisodesToSee').showsMembersEpisodesToSee;
 *
 * // state value example
 * {
 *   '12': [               // member ID
 *     1234, 213, 2343,    // list of episodes ID
 *   ],
 *   ...,
 * }
 *
 * @param {Object} state
 * @param {Object} action
 *
 * @returns {Object}
 */
export default function membersEpisodesToSeeReducer(
  state = initialState,
  action
) {
  switch (action.type) {
    case constants.FETCH_EPISODES_LIST:
      return {
        ...state,
        [action.payload.userId]: unique(
          arrayToID(
            _reduce(
              action.payload.shows,
              (sum, show) => {
                sum.push(...show.unseen);
                return sum;
              },
              []
            )
          )
        )
      };

    case constants.MARK_MANY_EPISODE_AS_WATCHED:
    case constants.MARK_MANY_EPISODE_AS_REWATCHED:
    case constants.MARK_EPISODE_AS_HIDDEN: {
      const userId = BetaSeries.user.userId;

      if (!Object.prototype.hasOwnProperty.call(state, userId)) {
        return state;
      }

      const episodeIds = action.payload.episodeIds;
      let memberEpisodesToSee = state[userId];

      if (
        memberEpisodesToSee &&
        memberEpisodesToSee.length &&
        episodeIds &&
        episodeIds.length
      ) {
        const episodeIdsSet = new Set(episodeIds);
        memberEpisodesToSee = memberEpisodesToSee.filter(
          episodeId => !episodeIdsSet.has(episodeId)
        );
      }

      return {
        ...state,
        [userId]: memberEpisodesToSee
      };
    }

    default:
      return state;
  }
}
