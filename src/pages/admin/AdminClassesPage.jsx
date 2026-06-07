import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import ClassManageTable from '../../components/admin/ClassManageTable';
import ClassFormModal from '../../components/admin/ClassFormModal';
import ClassApplicantsModal from '../../components/admin/ClassApplicantsModal';
import Button from '../../components/common/Button';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { REGISTRATION_STATUS } from '../../utils/constants';

export default function AdminClassesPage() {
  const {
    classes,
    registrations,
    users,
    createClass,
    updateClass,
    deleteClass,
    hideClass,
  } = useAppData();
  const { showToast } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [applicantTarget, setApplicantTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (classItem) => {
    setEditing(classItem);
    setFormOpen(true);
  };

  const handleSubmit = (payload) => {
    if (editing) {
      updateClass(editing.id, payload);
      showToast('강좌가 수정되었어요.', 'success');
    } else {
      createClass(payload);
      showToast('강좌가 추가되었어요.', 'success');
    }
    setFormOpen(false);
    setEditing(null);
  };

  const applicantsOf = useMemo(() => {
    if (!applicantTarget) return [];
    return registrations
      .filter((r) => r.classId === applicantTarget.id)
      .map((r) => ({ registration: r, user: users.find((u) => u.id === r.userId) }));
  }, [applicantTarget, registrations, users]);

  // Whether the class targeted for deletion has active applicants.
  const deleteHasApplicants = useMemo(() => {
    if (!deleteTarget) return false;
    return registrations.some(
      (r) =>
        r.classId === deleteTarget.id && r.status === REGISTRATION_STATUS.REGISTERED
    );
  }, [deleteTarget, registrations]);

  const confirmDelete = () => {
    if (deleteHasApplicants) {
      hideClass(deleteTarget.id);
      showToast('신청자가 있어 숨김 처리했어요.', 'info');
    } else {
      deleteClass(deleteTarget.id);
      showToast('강좌가 삭제되었어요.', 'success');
    }
    setDeleteTarget(null);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1 className="admin-page-title">강의관리</h1>
        <Button variant="primary" size="sm" onClick={openCreate}>
          <Plus size={16} /> 강좌 추가
        </Button>
      </div>

      {classes.length === 0 ? (
        <EmptyState message="등록된 강좌가 없어요." />
      ) : (
        <ClassManageTable
          classes={classes}
          onEdit={openEdit}
          onApplicants={setApplicantTarget}
          onDelete={setDeleteTarget}
        />
      )}

      <ClassFormModal
        open={formOpen}
        editing={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />

      <ClassApplicantsModal
        open={Boolean(applicantTarget)}
        classItem={applicantTarget}
        applicants={applicantsOf}
        onClose={() => setApplicantTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title={deleteHasApplicants ? '신청자가 있는 강좌' : '강좌 삭제'}
        message={
          deleteHasApplicants
            ? '신청자가 있어 삭제할 수 없어요. 대신 숨김 처리할까요?'
            : '이 강좌를 삭제하시겠어요?'
        }
        confirmLabel={deleteHasApplicants ? '숨김 처리' : '삭제'}
        confirmVariant="danger"
      />
    </div>
  );
}
