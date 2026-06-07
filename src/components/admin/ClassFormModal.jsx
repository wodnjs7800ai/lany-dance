import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import SelectBox from '../common/SelectBox';
import {
  CLASS_TYPE,
  CLASS_TYPE_LABEL,
  CLASS_STATUS,
  CLASS_STATUS_LABEL,
} from '../../utils/constants';

const TYPE_OPTIONS = Object.values(CLASS_TYPE).map((v) => ({
  value: v,
  label: CLASS_TYPE_LABEL[v],
}));

const STATUS_OPTIONS = [
  CLASS_STATUS.OPEN,
  CLASS_STATUS.ALMOST_FULL,
  CLASS_STATUS.CLOSED,
  CLASS_STATUS.HIDDEN,
].map((v) => ({ value: v, label: CLASS_STATUS_LABEL[v] }));

const emptyForm = {
  songTitle: '',
  artist: '',
  classType: CLASS_TYPE.ONEDAY,
  instructorName: '라니쌤',
  date: '',
  startTime: '',
  endTime: '',
  pricePoint: '',
  capacity: '',
  status: CLASS_STATUS.OPEN,
  levelLabel: '',
  description: '',
  notice: '',
  supplies: '',
  locationName: '',
  locationAddress: '',
  detailAddress: '',
  latitude: '',
  longitude: '',
  placeNote: '',
  kakaoMapUrl: '',
  naverMapUrl: '',
  naverDirectionUrl: '',
};

// Flatten a class record into the flat form shape.
function toForm(classItem) {
  if (!classItem) return emptyForm;
  const loc = classItem.location || {};
  return {
    songTitle: classItem.songTitle ?? '',
    artist: classItem.artist ?? '',
    classType: classItem.classType ?? CLASS_TYPE.ONEDAY,
    instructorName: classItem.instructorName ?? '라니쌤',
    date: classItem.date ?? '',
    startTime: classItem.startTime ?? '',
    endTime: classItem.endTime ?? '',
    pricePoint: classItem.pricePoint ?? '',
    capacity: classItem.capacity ?? '',
    status: classItem.status ?? CLASS_STATUS.OPEN,
    levelLabel: classItem.levelLabel ?? '',
    description: classItem.description ?? '',
    notice: classItem.notice ?? '',
    supplies: (classItem.supplies || []).join(', '),
    locationName: loc.name ?? '',
    locationAddress: loc.address ?? '',
    detailAddress: loc.detailAddress ?? '',
    latitude: loc.latitude ?? '',
    longitude: loc.longitude ?? '',
    placeNote: loc.placeNote ?? '',
    kakaoMapUrl: loc.kakaoMapUrl ?? '',
    naverMapUrl: loc.naverMapUrl ?? '',
    naverDirectionUrl: loc.naverDirectionUrl ?? '',
  };
}

// Rebuild a class payload from the flat form.
function toPayload(form) {
  return {
    songTitle: form.songTitle,
    artist: form.artist,
    classType: form.classType,
    instructorName: form.instructorName || '라니쌤',
    date: form.date || null,
    startTime: form.startTime || null,
    endTime: form.endTime || null,
    pricePoint: form.pricePoint === '' ? null : Number(form.pricePoint),
    capacity: Number(form.capacity) || 0,
    status: form.status,
    levelLabel: form.levelLabel,
    description: form.description,
    notice: form.notice,
    supplies: form.supplies
      ? form.supplies.split(',').map((s) => s.trim()).filter(Boolean)
      : [],
    thumbnailImage: '',
    location: {
      name: form.locationName,
      address: form.locationAddress,
      detailAddress: form.detailAddress,
      latitude: form.latitude === '' ? null : Number(form.latitude),
      longitude: form.longitude === '' ? null : Number(form.longitude),
      placeNote: form.placeNote,
      mapProvider: 'both',
      kakaoMapUrl: form.kakaoMapUrl,
      kakaoDirectionUrl: '',
      naverMapUrl: form.naverMapUrl,
      naverDirectionUrl: form.naverDirectionUrl,
    },
  };
}

// Add / edit class form modal.
export default function ClassFormModal({ open, editing, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (open) setForm(toForm(editing));
  }, [open, editing]);

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.songTitle.trim() || !form.artist.trim()) return;
    onSubmit(toPayload(form));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? '강좌 수정' : '강좌 추가'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            저장
          </Button>
        </>
      }
    >
      <div className="class-form">
        <h3 className="class-form-group">기본 정보</h3>
        <div className="class-form-grid">
          <FormInput label="곡명" value={form.songTitle} onChange={update('songTitle')} />
          <FormInput label="아티스트" value={form.artist} onChange={update('artist')} />
          <SelectBox
            label="수업 유형"
            options={TYPE_OPTIONS}
            value={form.classType}
            onChange={update('classType')}
          />
          <FormInput label="난이도" value={form.levelLabel} onChange={update('levelLabel')} />
        </div>
        <FormInput
          label="수업 설명"
          as="textarea"
          rows={2}
          value={form.description}
          onChange={update('description')}
        />

        <h3 className="class-form-group">일정 정보</h3>
        <div className="class-form-grid">
          <FormInput label="날짜" type="date" value={form.date} onChange={update('date')} />
          <FormInput label="시작 시간" type="time" value={form.startTime} onChange={update('startTime')} />
          <FormInput label="종료 시간" type="time" value={form.endTime} onChange={update('endTime')} />
        </div>

        <h3 className="class-form-group">장소 정보</h3>
        <div className="class-form-grid">
          <FormInput label="장소명" value={form.locationName} onChange={update('locationName')} />
          <FormInput label="주소" value={form.locationAddress} onChange={update('locationAddress')} />
          <FormInput label="상세주소" value={form.detailAddress} onChange={update('detailAddress')} />
          <FormInput label="위도" type="number" value={form.latitude} onChange={update('latitude')} />
          <FormInput label="경도" type="number" value={form.longitude} onChange={update('longitude')} />
          <FormInput label="장소 안내" value={form.placeNote} onChange={update('placeNote')} />
          <FormInput label="카카오지도 URL" value={form.kakaoMapUrl} onChange={update('kakaoMapUrl')} />
          <FormInput label="네이버지도 URL" value={form.naverMapUrl} onChange={update('naverMapUrl')} />
          <FormInput label="길찾기 URL" value={form.naverDirectionUrl} onChange={update('naverDirectionUrl')} />
        </div>

        <h3 className="class-form-group">운영 정보</h3>
        <div className="class-form-grid">
          <FormInput label="정원" type="number" value={form.capacity} onChange={update('capacity')} />
          <FormInput label="수강 포인트" type="number" value={form.pricePoint} onChange={update('pricePoint')} />
          <SelectBox
            label="상태"
            options={STATUS_OPTIONS}
            value={form.status}
            onChange={update('status')}
          />
          <FormInput
            label="준비물 (쉼표로 구분)"
            value={form.supplies}
            onChange={update('supplies')}
          />
        </div>
        <FormInput
          label="주의사항"
          as="textarea"
          rows={2}
          value={form.notice}
          onChange={update('notice')}
        />
      </div>
    </Modal>
  );
}
