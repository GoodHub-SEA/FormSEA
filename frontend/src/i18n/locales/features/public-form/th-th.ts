import { thTH as fields } from './fields'
import { thTH as table } from './table'

export const thTH = {
  errors: {
    notAvailable: 'แบบฟอร์มนี้ไม่พร้อมใช้งานในขณะนี้',
    notFound: 'ไม่พบแบบฟอร์มที่คุณกำลังมองหา',
    deleted: 'แบบฟอร์มนี้ถูกลบไปแล้ว',
    private: 'แบบฟอร์มนี้เป็นแบบฟอร์มส่วนตัว',
    submissionSecretKeyInvalid: {
      title: 'ไม่สามารถส่งแบบฟอร์มได้',
      header: 'ไม่สามารถส่งแบบฟอร์มได้',
      message: 'คีย์ลับสำหรับการส่งไม่ถูกต้อง โปรดลองอีกครั้ง',
    },
    myinfo: 'เกิดข้อผิดพลาดในการดึงข้อมูล MyInfo ของคุณ โปรดลองอีกครั้งในภายหลัง',
    submitFailure: 'เกิดข้อผิดพลาดในการส่งแบบฟอร์ม โปรดลองอีกครั้งในภายหลัง',
    verifiedFieldExpired: 'การยืนยันของคุณหมดอายุแล้ว โปรดยืนยันอีกครั้ง',
  },
  components: {
    header: {
      estTime: 'คาดว่าจะใช้เวลา {estTime} นาทีในการกรอกข้อมูล',
    },
    submitButton: {
      loadingText: 'กำลังส่ง...',
      visuallyHidden: 'ส่งแบบฟอร์ม',
      preventSubmission: 'การส่งถูกปิดใช้งาน',
      proceedToPay: 'ดำเนินการชำระเงิน',
      submitNow: 'ส่งเลย',
    },
    fields,
    table,
    feedbackBlock: {
      title: {
        payment: 'ความคิดเห็นเกี่ยวกับประสบการณ์การชำระเงิน',
        general: 'ความคิดเห็นเกี่ยวกับแบบฟอร์มนี้',
      },
      rating: {
        label: 'คะแนนของคุณ',
        error: 'โปรดให้คะแนน',
      },
      commentPlaceholder: 'แบ่งปันความคิดเห็นของคุณ (ไม่บังคับ)',
      submitButton: 'ส่งความคิดเห็น',
    },
    instructions: {
      title: 'คำแนะนำ',
    },
  },
}

