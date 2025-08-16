import { PartialDeep } from 'type-fest'

import { Fields } from '.'

export const thTH: PartialDeep<Fields> = {
  yesNo: {
    yes: 'ใช่',
    no: 'ไม่',
  },
  option: {
    others: 'อื่นๆ',
  },
  dropdown: {
    placeholder: 'กรุณาเลือกตัวเลือก',
    nothingFound: 'ไม่พบผลลัพธ์ที่ตรงกัน',
  },
  attachment: {
    maxFileSize: 'ขนาดไฟล์จำกัด: ไม่เกิน {readableMaxSize}',
    button: {
      label: 'อัปโหลดไฟล์',
    },
    dragNdrop: {
      title: 'ลากและวางไฟล์ที่นี่',
      subtitle: 'หรือ',
      button: 'เลือกไฟล์',
    },
    validation: {
      fileSizeExceeded: 'ขนาดไฟล์เกินขีดจำกัด {readableMaxSize}',
      fileExtensionNotAllowed: 'นามสกุลไฟล์ไม่ได้รับอนุญาต',
      fileNameContainsInvalidChar: 'ชื่อไฟล์มีอักขระที่ไม่ถูกต้อง',
      emptyFile: 'ไฟล์ว่างเปล่า',
      virus: 'ไฟล์นี้อาจมีไวรัส',
      scanFailed: 'การสแกนไวรัสล้มเหลว',
    },
  },
  email: {
    validation: {
      invalid: 'กรุณาใส่อีเมลที่ถูกต้อง',
      domainDisallowed: 'อีเมลที่ป้อนไม่ได้อยู่ในโดเมนที่อนุญาต',
    },
  },
  mobile: {
    countryCode: {
      label: 'รหัสประเทศ',
      placeholder: 'เลือกรหัสประเทศ',
    },
    validation: {
      invalid: 'กรุณาใส่หมายเลขโทรศัพท์มือถือที่ถูกต้อง',
    },
  },
  number: {
    validation: {
      invalid: 'กรุณาใส่ตัวเลขที่ถูกต้อง',
    },
  },
  decimal: {
    validation: {
      invalid: 'กรุณาใส่ตัวเลขทศนิยมที่ถูกต้อง',
    },
  },
  nric: {
    validation: {
      invalid: 'กรุณาใส่หมายเลข NRIC/FIN ที่ถูกต้อง',
    },
  },
  uen: {
    validation: {
      invalid: 'กรุณาใส่หมายเลข UEN ที่ถูกต้อง',
    },
  },
  date: {
    validation: {
      invalid: 'กรุณาใส่วันที่ที่ถูกต้อง',
    },
  },
  verification: {
    button: {
      label: {
        verify: 'ยืนยัน',
        verified: 'ยืนยันแล้ว',
      },
    },
    modal: {
      email: {
        title: 'ยืนยันอีเมลของคุณ',
        description: 'รหัสยืนยัน 6 หลักได้ถูกส่งไปยังอีเมลของคุณ มีอายุ 30 นาที',
      },
      mobile: {
        title: 'ยืนยันหมายเลขโทรศัพท์มือถือของคุณ',
        description: 'รหัสยืนยัน 6 หลักได้ถูกส่งไปยังโทรศัพท์มือถือของคุณ มีอายุ 30 นาที',
      },
      otp: {
        label: 'รหัสยืนยัน',
        placeholder: 'ใส่รหัสยืนยัน 6 หลัก',
        button: 'ยืนยัน',
        resend: 'ส่งรหัสใหม่',
        countdown: 'ส่งรหัสใหม่ใน {countdown}',
      },
      error: {
        invalid: 'รหัสยืนยันไม่ถูกต้อง',
        expired: 'รหัสยืนยันหมดอายุแล้ว กรุณาขอรหัสใหม่',
        missingField: 'กรุณาใส่ {fieldType} ก่อนยืนยัน',
      },
    },
  },
  table: {
    addRowButton: 'เพิ่มแถว',
    deleteRowButton: 'ลบแถว',
  },
  rating: {
    validation: {
      invalid: 'กรุณาให้คะแนน',
    },
  },
  countryRegion: {
    country: {
      label: 'ประเทศ',
      placeholder: 'เลือกประเทศ',
    },
    region: {
      label: 'จังหวัด/รัฐ',
      placeholder: 'เลือกจังหวัด/รัฐ',
    },
  },
  address: {
    unit: {
      label: 'หมายเลขห้อง',
      placeholder: 'เช่น #01-01',
    },
    block: {
      label: 'บล็อก',
      placeholder: 'เช่น 335',
    },
    street: {
      label: 'ถนน',
      placeholder: 'เช่น ถนนสมิธ',
    },
    building: {
      label: 'ชื่ออาคาร',
      placeholder: 'เช่น อาคารสมิธ',
    },
    postal: {
      label: 'รหัสไปรษณีย์',
      placeholder: 'เช่น 408600',
    },
  },
}

