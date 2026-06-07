import Modal from '../common/Modal';
import ApplicantList from './ApplicantList';
import { getRemainingSeats } from '../../utils/classStatus';
import { formatSchedule } from '../../utils/formatDate';

// Shows the applicants of a single class.
export default function ClassApplicantsModal({ open, classItem, applicants = [], onClose }) {
  if (!classItem) return null;
  return (
    <Modal open={open} onClose={onClose} title="신청자 목록" size="lg">
      <div className="applicants-summary">
        <h3>
          {classItem.artist} - {classItem.songTitle}
        </h3>
        <p>{formatSchedule(classItem.date, classItem.startTime, classItem.endTime)}</p>
        <p>{classItem.location?.name}</p>
        <p>
          정원 {classItem.capacity}명 · 신청 {classItem.registeredCount}명 · 잔여{' '}
          {getRemainingSeats(classItem)}명
        </p>
      </div>
      <ApplicantList applicants={applicants} />
    </Modal>
  );
}
