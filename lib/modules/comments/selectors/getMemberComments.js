import { createSelector } from 'reselect';
import _filter from 'lodash/filter';
import _orderBy from 'lodash/orderBy';
import * as commons from './commons';

/**
 * Select member comments from state
 *
 * @alias module:Comments.getMemberComments
 * @category selectors
 *
 * @example
 * const mapStateToProps = (state, props) => ({
 *   show: BetaSeries.getSelector('comments', 'getMemberComments')(state, {
 *     memberId: props.memberId
 *   });
 * });
 *
 * @param {Object}  [state]           Redux state
 * @param {Object}  [obj]             Accept the following:
 * @param {Object}  [obj.memberId]    Member ID
 * @param {String}  [obj.order]       Chronological order of return, `desc` or `asc` (default `asc`)
 *
 * @returns {Array}                   List of comments or `undefined`
 */
const getMemberComments = createSelector(
  [
    commons.getComments,
    commons.getMemberComments,
    commons.getMemberId,
    commons.getOrder
  ],
  (comments, memberComments, memberId, order) => {
    const commentIds = !Object.prototype.hasOwnProperty.call(
      memberComments,
      memberId
    )
      ? null
      : memberComments[memberId];

    if (!commentIds) {
      return undefined;
    }

    let commentIdsSet = null;

    const commentsFiltered = _filter(comments, comment => {
      if (!commentIdsSet) {
        commentIdsSet = new Set(commentIds);
      }

      return commentIdsSet.has(comment.id);
    });

    return commentsFiltered.length === 0
      ? undefined
      : _orderBy(commentsFiltered, 'id', order);
  }
);

export default getMemberComments;
