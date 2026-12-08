/* =========================================================
   Pobtham Sudto – Personal Website
   All visible text lives in the I18N object below (Thai + English).
   Content source: Pobtham_Sudto_Resume.pdf (no facts added).
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ---------------------------------------------------------
     1. Text strings – edit here to update the website.
     --------------------------------------------------------- */
  var I18N = {
    th: {
      meta: {
        title: "Pobtham Sudto | วิศวกรทดสอบ R&D",
        description: "Pobtham Sudto – วิศวกรทดสอบ R&D ด้านการพัฒนาระบบทดสอบ การทดสอบทางไฟฟ้า และการตรวจสอบผลิตภัณฑ์อิเล็กทรอนิกส์และระบบแหล่งจ่ายไฟ",
        langButton: "Switch to English"
      },
      skip: "ข้ามไปยังเนื้อหา",
      nav: {
        about: "เกี่ยวกับ",
        experience: "ประสบการณ์",
        skills: "ทักษะ",
        education: "การศึกษา",
        credentials: "ภาษา & ใบรับรอง",
        projects: "ผลงาน",
        contact: "ติดต่อ",
        openMenu: "เปิดเมนู",
        closeMenu: "ปิดเมนู"
      },
      location: "สุพรรณบุรี ประเทศไทย",
      hero: {
        greeting: "สวัสดีครับ ผม",
        role: "วิศวกรทดสอบ R&D (R&D Testing Engineer)",
        tagline: "พัฒนาระบบทดสอบอัตโนมัติและตรวจสอบความถูกต้องของผลิตภัณฑ์อิเล็กทรอนิกส์และระบบแหล่งจ่ายไฟ",
        contact: "ติดต่อผม",
        download: "ดาวน์โหลดเรซูเม่"
      },
      about: {
        title: "เกี่ยวกับผม",
        text: "วิศวกรทดสอบ R&D ที่มีประสบการณ์มากกว่า 2 ปี ด้านการพัฒนาระบบทดสอบ (Test Development) การทดสอบทางไฟฟ้า และการตรวจสอบความถูกต้อง (Validation) ของผลิตภัณฑ์อิเล็กทรอนิกส์และระบบแหล่งจ่ายไฟ มีประสบการณ์ในการพัฒนา Wiring Fixture, Test Fixture และระบบทดสอบอัตโนมัติ ถนัดการใช้ Python, LabVIEW, NI TestStand, การเขียนโปรแกรม PLC และการสื่อสารกับเครื่องมือวัดผ่าน VISA/SCPI รวมถึงมีทักษะการใช้งานเครื่องมือในห้องปฏิบัติการ การวิเคราะห์สมรรถนะทางไฟฟ้า และเครื่องมือคุณภาพเชิงสถิติ เช่น GR&R และ Cpk",
        facts: [
          { value: "2+ ปี", label: "ประสบการณ์ด้านการทดสอบและ Validation" },
          { value: "R&D Testing Engineer", label: "Delta Electronics (Thailand) PCL." },
          { value: "เกียรตินิยมอันดับ 2", label: "มหาวิทยาลัยศิลปากร (GPA 3.44)" }
        ]
      },
      experience: {
        title: "ประสบการณ์ทำงาน",
        items: [
          {
            role: "R&D Testing Engineer",
            company: "Delta Electronics (Thailand) PCL.",
            date: "ส.ค. 2025 – ปัจจุบัน",
            points: [
              "ทดสอบทางไฟฟ้าและตรวจสอบความถูกต้อง (Validation) ของ PSU และระบบไฟฟ้ากำลัง",
              "ทดสอบสมรรถนะ เช่น Voltage Regulation, Ripple & Noise, Dynamic Load และฟังก์ชันการป้องกัน (Protection)",
              "ใช้งานเครื่องมือในห้องปฏิบัติการ เช่น Power Analyzer, AC Source, Electronic Load และ Oscilloscope",
              "พัฒนาสคริปต์ Python สำหรับการทดสอบอัตโนมัติ การควบคุมเครื่องมือวัด การเก็บข้อมูล และการสร้างรายงาน"
            ]
          },
          {
            role: "Test Development Engineer",
            company: "SVI Public Company Limited",
            date: "เม.ย. 2024 – ก.ค. 2025",
            points: [
              "ออกแบบและพัฒนา Wiring Fixture และ Test Fixture สำหรับการทดสอบผลิตภัณฑ์อิเล็กทรอนิกส์",
              "พัฒนาและดูแลระบบทดสอบอัตโนมัติด้วย LabVIEW, NI TestStand, Python และ PLC",
              "เชื่อมต่อเครื่องมือวัด เช่น Power Supply, DMM, DAQ และ Oscilloscope ผ่านการสื่อสาร VISA/SCPI",
              "แก้ไขปัญหาระบบทดสอบ ตรวจสอบการสอบเทียบ (Calibration Verification) และวิเคราะห์ระบบการวัดด้วย GR&R และ Cpk"
            ]
          },
          {
            role: "Scholarship Intern (นักศึกษาฝึกงานทุน)",
            company: "NHK Spring (Thailand) Co., Ltd.",
            date: "มิ.ย. 2023 – ต.ค. 2023",
            points: [
              "พัฒนาระบบติดตามการทำงานของ AGV เพื่อลดการเสียของเครื่องจักร",
              "ออกแบบหน้าจอมอนิเตอร์แสดงสถานะการทำงานและสภาพแบตเตอรี่ของ AGV",
              "วิเคราะห์ข้อมูลจากระบบมอนิเตอร์เพื่อสนับสนุนการวางแผนบำรุงรักษาเชิงป้องกัน (PM)"
            ]
          }
        ]
      },
      skills: {
        title: "ทักษะ",
        groups: [
          { name: "Programming & Automation", items: ["Python (PyVISA, pyserial, openpyxl)", "C# (Windows Forms)", "C/C++", "LabVIEW", "NI TestStand", "PLC", "SQL (SQLite, MySQL)"] },
          { name: "Test & Measurement Equipment", items: ["Power Analyzer", "AC & Bidirectional Sources", "Electronic Load (Chroma)", "Oscilloscope", "Digital Multimeter", "DAQ"] },
          { name: "Protocols & Communication", items: ["VISA/SCPI", "PMBus", "I2C", "RS-232", "RS-485", "GPIB", "CAN", "MQTT"] },
          { name: "Hardware & Validation", items: ["PSU & Power Shelf Testing", "CBU & CBS Testing", "Wiring & Test Fixture Design", "PCB Design", "GR&R", "Cpk", "FCT", "ATS"] },
          { name: "Soft Skills", soft: true, items: ["การแก้ปัญหา (Problem Solving)", "ความละเอียดรอบคอบ (Attention to Detail)", "การวิเคราะห์หาสาเหตุ (Root Cause Analysis)", "การทำงานร่วมกับทีมข้ามสายงาน", "เรียนรู้เร็วและปรับตัวได้ดี"] }
        ]
      },
      education: {
        title: "การศึกษา",
        items: [
          {
            degree: "วิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมอิเล็กทรอนิกส์และระบบคอมพิวเตอร์ (B.Eng.)",
            school: "มหาวิทยาลัยศิลปากร",
            date: "ก.ค. 2020 – มี.ค. 2024",
            honor: "เกียรตินิยมอันดับ 2 (GPA 3.44)"
          }
        ]
      },
      transcript: {
        title: "ใบแสดงผลการเรียน (Academic Transcript)",
        subtitle: "คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม • มหาวิทยาลัยศิลปากร",
        viewPdf: "เปิดดูไฟล์ PDF",
        downloadPdf: "ดาวน์โหลด PDF",
        showBtn: "ดูรายวิชาทั้งหมด",
        hideBtn: "ซ่อนรายวิชา",
        allTerms: "ทั้งหมด",
        gpaLabel: "เกรดเฉลี่ยสะสม (GPA)",
        creditsLabel: "หน่วยกิตที่ผ่าน",
        coursesLabel: "จำนวนรายวิชา",
        honorLabel: "เกียรตินิยม",
        honorValue: "อันดับ 2",
        colCode: "รหัสวิชา",
        colTitle: "ชื่อรายวิชา",
        colCredits: "หน่วยกิต",
        colGrade: "เกรด",
        termCredits: "หน่วยกิต",
        termGpa: "เกรดเฉลี่ยภาค",
        note: "ข้อมูลจากใบแสดงผลการเรียน มหาวิทยาลัยศิลปากร (ละเว้นข้อมูลส่วนบุคคลเพื่อความปลอดภัย) • ผ่านเกณฑ์ภาษาอังกฤษตามหลักสูตร",
        terms: {
          "2020-1": { label: "ภาค 1 / 2020", full: "ภาคการศึกษาที่ 1 ปีการศึกษา 2020" },
          "2020-2": { label: "ภาค 2 / 2020", full: "ภาคการศึกษาที่ 2 ปีการศึกษา 2020" },
          "2021-1": { label: "ภาค 1 / 2021", full: "ภาคการศึกษาที่ 1 ปีการศึกษา 2021" },
          "2021-2": { label: "ภาค 2 / 2021", full: "ภาคการศึกษาที่ 2 ปีการศึกษา 2021" },
          "2022-1": { label: "ภาค 1 / 2022", full: "ภาคการศึกษาที่ 1 ปีการศึกษา 2022" },
          "2022-2": { label: "ภาค 2 / 2022", full: "ภาคการศึกษาที่ 2 ปีการศึกษา 2022" },
          "2022-S": { label: "ฤดูร้อน / 2022", full: "ภาคฤดูร้อน ปีการศึกษา 2022" },
          "2023-1": { label: "ภาค 1 / 2023", full: "ภาคการศึกษาที่ 1 ปีการศึกษา 2023" },
          "2023-2": { label: "ภาค 2 / 2023", full: "ภาคการศึกษาที่ 2 ปีการศึกษา 2023" }
        }
      },
      credentials: {
        title: "ภาษาและใบรับรอง",
        languages: "ภาษา",
        certs: "ใบรับรอง (10)",
        certIssuer: "ภาควิชาวิศวกรรมไฟฟ้า คณะวิศวกรรมศาสตร์และเทคโนโลยีอุตสาหกรรม • มหาวิทยาลัยศิลปากร",
        viewPdf: "เปิดดูไฟล์ PDF",
        downloadPdf: "ดาวน์โหลด PDF",
        openPage: "ดูใบประกาศ",
        langItems: [
          { name: "ภาษาไทย", level: "ภาษาแม่ (Native)" },
          { name: "ภาษาอังกฤษ", level: "ระดับกลาง (B1)" }
        ],
        certItems: [
          { title: "การพัฒนาระบบ IoT โดยใช้ ESP32 และ LINEBOT รุ่นที่ 2", meta: "13 ม.ค. 2024 • 6 ชั่วโมง", page: 10 },
          { title: "การพัฒนาโปรแกรมด้วย Python เบื้องต้น รุ่นที่ 2 (Module 1: Introduction to Python)", meta: "23–24 ธ.ค. 2023 • 12 ชั่วโมง", page: 9 },
          { title: "การใช้โปรแกรมจำลองการทำงาน SPICE ในการออกแบบวงจรไฟฟ้าและอิเล็กทรอนิกส์สำหรับงานระบบอัจฉริยะและ IoT", meta: "16–17 ธ.ค. 2023 • 18 ชั่วโมง", page: 8 },
          { title: "การใช้งาน PLC ร่วมกับ HMI สำหรับระบบอัตโนมัติในอุตสาหกรรม รุ่นที่ 1", meta: "2–3 ธ.ค. 2023 • 12 ชั่วโมง", page: 7 },
          { title: "การ Configuration อุปกรณ์ในระบบเครือข่ายเพื่อการทำงานสำหรับผู้เริ่มต้น รุ่นที่ 1", meta: "8–9 ต.ค. 2022 • 12 ชั่วโมง", page: 6 },
          { title: "การเปรียบเทียบประสิทธิภาพของเซ็นเซอร์และทรานสดิวเซอร์", meta: "3 ก.ย. 2022 • 6 ชั่วโมง", page: 5 },
          { title: "โครงการอบรมเชิงปฏิบัติการพัฒนาทักษะการปฏิบัติงานด้านวิศวกรรมไฟฟ้า กลุ่มที่ 2", meta: "6–7 ส.ค. 2022 • 14 ชั่วโมง", page: 4 },
          { title: "การตรวจจับวัตถุในภาพ โดยใช้ Python ร่วมกับ YOLO", meta: "24 มิ.ย. 2022", page: 3 },
          { title: "การสร้าง LINE Chatbot โดยใช้ Python ร่วมกับ Flask และ wit.ai รุ่นที่ 2", meta: "21–22 เม.ย. 2022", page: 2 },
          { title: "โครงการอบรมเชิงปฏิบัติการ การเขียนโปรแกรมภาษา Python เบื้องต้น รุ่นที่ 2", meta: "12 & 19 ธ.ค. 2020", page: 1 }
        ]
      },
      projects: {
        title: "ผลงานเด่น",
        viewSlides: "ดูสไลด์นำเสนอ",
        items: [
          {
            name: "S/N Gate & Traceability Tracker",
            desc: "แอปพลิเคชันเดสก์ท็อปสำหรับตรวจสอบสถานะผ่านการทดสอบ ATS ก่อนเข้าสู่การทดสอบ EDVT/SDVT ช่วยป้องกันความผิดพลาดหลุดรอดในกระบวนการ (Process Escape)",
            tech: ["C#", "SQLite"]
          },
          {
            name: "Automated PSU Test & Reporting Suite",
            desc: "ชุดสคริปต์ควบคุมเครื่องมือวัดและสร้างรายงาน Excel สำหรับแหล่งจ่ายไฟและโหลด เพื่อให้งาน Validation รวดเร็วและเป็นระบบมากขึ้น",
            tech: ["Python", "PyVISA", "openpyxl"]
          },
          {
            name: "Monitoring System of Status and Battery AGV",
            desc: "ระบบติดตามสถานะการทำงานและสภาพแบตเตอรี่ของรถ AGV แบบเรียลไทม์ เพื่อลดการหยุดชะงักของเครื่องจักรและสนับสนุนการวางแผนบำรุงรักษาเชิงป้องกัน (PM)",
            tech: ["AGV Monitoring", "Dashboard", "Preventive Maintenance"],
            link: "https://drive.google.com/file/d/1KuGQfPbaFBgosBnUzTSfQDEJf-2UoApa/view?usp=sharing"
          },
          {
            name: "Automation Color Sensor Counter PLC",
            desc: "ชุดทดลองคัดแยกและนับวัตถุสีบนสายพานลำเลียงอัตโนมัติ ควบคุมด้วย Mitsubishi FX Series PLC (Ladder Logic) ร่วมกับเซนเซอร์สีแบบดิจิทัล ตัวผลัก Stepper Motor และจอ Counter 7-Segment",
            tech: ["Mitsubishi PLC", "Ladder Logic", "Color Sensor", "Stepper Motor"],
            link: "assets/projects/Automation_Color_Sensor_Counter_PLC.pdf"
          },
          {
            name: "Classroom Reservation System",
            desc: "เว็บแอปพลิเคชันจองห้องเรียนคณะวิศวกรรมศาสตร์ฯ พัฒนาด้วย Django รองรับการสมัครสมาชิก เข้าสู่ระบบ ค้นหาห้องตามอาคาร/ชั้น/วันที่ จองและยกเลิกห้อง พร้อมระบบจัดการหลังบ้าน Django Admin",
            tech: ["Python", "Django", "SQLite", "HTML/CSS"],
            link: "assets/projects/Classroom_Reservation_System.pdf"
          },
          {
            name: "Robot Arm using ESP32 and Smartphone",
            desc: "ระบบควบคุมแขนกล 4 แกน (Base, Shoulder, Elbow, Gripper) ด้วยบอร์ด ESP32 และ Servo Motor ผ่านหน้า Web Server บนสมาร์ตโฟน พร้อมฟังก์ชันบันทึกและเล่นซ้ำลำดับการเคลื่อนไหว (Record & Play)",
            tech: ["ESP32", "C/C++", "Web Server", "Servo Control"],
            link: "assets/projects/Robot_Arm_ESP32.pdf"
          }
        ]
      },
      contact: {
        title: "ติดต่อ",
        lead: "ยินดีพูดคุยเรื่องงานด้านการทดสอบ ระบบทดสอบอัตโนมัติ และ Validation ติดต่อผมได้ตามช่องทางด้านล่าง",
        email: "อีเมล",
        phone: "โทรศัพท์",
        website: "เว็บไซต์ / พอร์ตโฟลิโอ",
        linkedin: "LinkedIn",
        github: "GitHub",
        location: "ที่อยู่",
        placeholder: "ยังไม่ได้ระบุ – เพิ่มลิงก์ภายหลัง"
      },
      footer: {
        rights: "สงวนลิขสิทธิ์",
        top: "กลับขึ้นด้านบน ↑"
      }
    },

    en: {
      meta: {
        title: "Pobtham Sudto | R&D Testing Engineer",
        description: "Pobtham Sudto – R&D Testing Engineer: test development, electrical testing and validation of electronic products and power supply systems.",
        langButton: "เปลี่ยนเป็นภาษาไทย"
      },
      skip: "Skip to content",
      nav: {
        about: "About",
        experience: "Experience",
        skills: "Skills",
        education: "Education",
        credentials: "Languages & Certs",
        projects: "Projects",
        contact: "Contact",
        openMenu: "Open menu",
        closeMenu: "Close menu"
      },
      location: "Suphanburi, Thailand",
      hero: {
        greeting: "Hello, I'm",
        role: "R&D Testing Engineer",
        tagline: "Building automated test systems and validating electronic products and power supply systems.",
        contact: "Contact Me",
        download: "Download Resume"
      },
      about: {
        title: "About Me",
        text: "R&D Testing Engineer with 2+ years of experience in test development, electrical testing, and validation of electronic products and power supply systems. Experienced in developing wiring fixtures, test fixtures, and automated test systems. Proficient in Python, LabVIEW, NI TestStand, PLC programming, and instrument communication using VISA/SCPI. Skilled in operating laboratory instruments, electrical performance analysis, and statistical quality tools such as GR&R and Cpk.",
        facts: [
          { value: "2+ years", label: "Experience in testing & validation" },
          { value: "R&D Testing Engineer", label: "Delta Electronics (Thailand) PCL." },
          { value: "Second-Class Honors", label: "Silpakorn University (GPA 3.44)" }
        ]
      },
      experience: {
        title: "Experience",
        items: [
          {
            role: "R&D Testing Engineer",
            company: "Delta Electronics (Thailand) PCL.",
            date: "Aug 2025 – Present",
            points: [
              "Perform electrical testing and validation of PSUs and power systems.",
              "Conduct performance tests, including voltage regulation, ripple & noise, dynamic load, and protection functions.",
              "Operate laboratory instruments such as Power Analyzers, AC Sources, Electronic Loads, and Oscilloscopes.",
              "Develop Python scripts for test automation, instrument control, data acquisition, and report generation."
            ]
          },
          {
            role: "Test Development Engineer",
            company: "SVI Public Company Limited",
            date: "Apr 2024 – Jul 2025",
            points: [
              "Designed and developed wiring fixtures and test fixtures for electronic product testing.",
              "Developed and maintained automated test systems using LabVIEW, NI TestStand, Python, and PLC.",
              "Integrated measurement instruments, including power supplies, DMMs, DAQs, and oscilloscopes, via VISA/SCPI.",
              "Performed test system troubleshooting, calibration verification, and measurement analysis using GR&R and Cpk."
            ]
          },
          {
            role: "Scholarship Intern",
            company: "NHK Spring (Thailand) Co., Ltd.",
            date: "Jun 2023 – Oct 2023",
            points: [
              "Developed an AGV monitoring system to reduce machine breakdowns.",
              "Designed a monitoring interface showing AGV operating status and battery conditions.",
              "Analyzed monitoring data to support preventive maintenance (PM) planning."
            ]
          }
        ]
      },
      skills: {
        title: "Skills",
        groups: [
          { name: "Programming & Automation", items: ["Python (PyVISA, pyserial, openpyxl)", "C# (Windows Forms)", "C/C++", "LabVIEW", "NI TestStand", "PLC", "SQL (SQLite, MySQL)"] },
          { name: "Test & Measurement Equipment", items: ["Power Analyzer", "AC & Bidirectional Sources", "Electronic Load (Chroma)", "Oscilloscope", "Digital Multimeter", "DAQ"] },
          { name: "Protocols & Communication", items: ["VISA/SCPI", "PMBus", "I2C", "RS-232", "RS-485", "GPIB", "CAN", "MQTT"] },
          { name: "Hardware & Validation", items: ["PSU & Power Shelf Testing", "CBU & CBS Testing", "Wiring & Test Fixture Design", "PCB Design", "GR&R", "Cpk", "FCT", "ATS"] },
          { name: "Soft Skills", soft: true, items: ["Problem Solving", "Attention to Detail", "Root Cause Analysis", "Cross-functional Collaboration", "Fast & Adaptable Learner"] }
        ]
      },
      education: {
        title: "Education",
        items: [
          {
            degree: "Bachelor of Engineering in Electronics and Computer System Engineering",
            school: "Silpakorn University",
            date: "Jul 2020 – Mar 2024",
            honor: "Second-Class Honors (GPA 3.44)"
          }
        ]
      },
      transcript: {
        title: "Academic Transcript",
        subtitle: "Faculty of Engineering and Industrial Technology • Silpakorn University",
        viewPdf: "View PDF",
        downloadPdf: "Download PDF",
        showBtn: "View Full Transcript",
        hideBtn: "Hide Courses",
        allTerms: "All Semesters",
        gpaLabel: "Cumulative GPA",
        creditsLabel: "Credits Passed",
        coursesLabel: "Total Courses",
        honorLabel: "Distinction",
        honorValue: "2nd Class Honours",
        colCode: "Course Code",
        colTitle: "Course Title",
        colCredits: "Credits",
        colGrade: "Grade",
        termCredits: "Credits",
        termGpa: "Term GPA",
        note: "Academic record from Silpakorn University (personal ID details omitted for privacy) • English language requirements fulfilled.",
        terms: {
          "2020-1": { label: "Sem 1 / 2020", full: "First Semester, 2020" },
          "2020-2": { label: "Sem 2 / 2020", full: "Second Semester, 2020" },
          "2021-1": { label: "Sem 1 / 2021", full: "First Semester, 2021" },
          "2021-2": { label: "Sem 2 / 2021", full: "Second Semester, 2021" },
          "2022-1": { label: "Sem 1 / 2022", full: "First Semester, 2022" },
          "2022-2": { label: "Sem 2 / 2022", full: "Second Semester, 2022" },
          "2022-S": { label: "Summer / 2022", full: "Summer, 2022" },
          "2023-1": { label: "Sem 1 / 2023", full: "First Semester, 2023" },
          "2023-2": { label: "Sem 2 / 2023", full: "Second Semester, 2023" }
        }
      },
      credentials: {
        title: "Languages & Certifications",
        languages: "Languages",
        certs: "Certificates (10)",
        certIssuer: "Dept. of Electrical Engineering, Faculty of Engineering and Industrial Technology • Silpakorn University",
        viewPdf: "View PDF",
        downloadPdf: "Download PDF",
        openPage: "View",
        langItems: [
          { name: "Thai", level: "Native" },
          { name: "English", level: "Intermediate (B1)" }
        ],
        certItems: [
          { title: "IoT System Development using ESP32 and LINE Bot (Batch 2)", meta: "Jan 13, 2024 • 6 hrs", page: 10 },
          { title: "Python Programming Development – Batch 2 (Module 1: Introduction to Python)", meta: "Dec 23–24, 2023 • 12 hrs", page: 9 },
          { title: "SPICE Circuit Simulation for Electrical & Electronic Design in Smart Systems and IoT", meta: "Dec 16–17, 2023 • 18 hrs", page: 8 },
          { title: "Industrial Automation using PLC and HMI (Batch 1)", meta: "Dec 2–3, 2023 • 12 hrs", page: 7 },
          { title: "Network Device Configuration for Beginners (Batch 1)", meta: "Oct 8–9, 2022 • 12 hrs", page: 6 },
          { title: "Performance Comparison of Sensors and Transducers", meta: "Sep 3, 2022 • 6 hrs", page: 5 },
          { title: "Practical Skills Development Workshop in Electrical Engineering (Group 2)", meta: "Aug 6–7, 2022 • 14 hrs", page: 4 },
          { title: "Image Object Detection using Python and YOLO", meta: "Jun 24, 2022", page: 3 },
          { title: "Building LINE Chatbot using Python, Flask, and Wit.ai (Batch 2)", meta: "Apr 21–22, 2022", page: 2 },
          { title: "Introduction to Python Programming Workshop (Batch 2)", meta: "Dec 12 & 19, 2020", page: 1 }
        ]
      },
      projects: {
        title: "Key Projects",
        viewSlides: "View Presentation",
        items: [
          {
            name: "S/N Gate & Traceability Tracker",
            desc: "A desktop app that verifies ATS pass status before EDVT/SDVT testing, preventing process escapes.",
            tech: ["C#", "SQLite"]
          },
          {
            name: "Automated PSU Test & Reporting Suite",
            desc: "Instrument control and Excel reporting scripts for power sources and loads that streamline validation.",
            tech: ["Python", "PyVISA", "openpyxl"]
          },
          {
            name: "Monitoring System of Status and Battery AGV",
            desc: "Real-time AGV monitoring system tracking operating status and battery health to reduce machine downtime and support preventive maintenance (PM) planning.",
            tech: ["AGV Monitoring", "Dashboard", "Preventive Maintenance"],
            link: "https://drive.google.com/file/d/1KuGQfPbaFBgosBnUzTSfQDEJf-2UoApa/view?usp=sharing"
          },
          {
            name: "Automation Color Sensor Counter PLC",
            desc: "Automated conveyor color-sorting and counting system built with a Mitsubishi FX Series PLC (Ladder Logic), digital color sensor, stepper-motor rejector, and 7-segment counter.",
            tech: ["Mitsubishi PLC", "Ladder Logic", "Color Sensor", "Stepper Motor"],
            link: "assets/projects/Automation_Color_Sensor_Counter_PLC.pdf"
          },
          {
            name: "Classroom Reservation System",
            desc: "Full-stack Django web application for searching and reserving faculty classrooms by building, floor, and date, with user authentication, booking/cancellation, and Django Admin management.",
            tech: ["Python", "Django", "SQLite", "HTML/CSS"],
            link: "assets/projects/Classroom_Reservation_System.pdf"
          },
          {
            name: "Robot Arm using ESP32 and Smartphone",
            desc: "4-DOF servo robotic arm (Base, Shoulder, Elbow, Gripper) controlled via an ESP32 Wi-Fi web server from a smartphone, supporting real-time sliders and Record/Play motion sequences.",
            tech: ["ESP32", "C/C++", "Web Server", "Servo Control"],
            link: "assets/projects/Robot_Arm_ESP32.pdf"
          }
        ]
      },
      contact: {
        title: "Contact",
        lead: "Happy to talk about testing, test automation, and validation work. Reach me through any of the channels below.",
        email: "Email",
        phone: "Phone",
        website: "Website / Portfolio",
        linkedin: "LinkedIn",
        github: "GitHub",
        location: "Location",
        placeholder: "Not provided – add link later"
      },
      footer: {
        rights: "All rights reserved.",
        top: "Back to top ↑"
      }
    }
  };

  /* ---------------------------------------------------------
     2. Contact details (language-independent, from the resume).
        Set `href: null` to show a placeholder card.
     --------------------------------------------------------- */
  var CONTACTS = [
    { key: "email", value: "Pobthamsutto@gmail.com", href: "mailto:Pobthamsutto@gmail.com", icon: "mail" },
    { key: "phone", value: "(+66) 95-956-4353", href: "tel:+66959564353", icon: "phone" },
    { key: "linkedin", value: "linkedin.com/in/pobtham-sudto-799a86282", href: "https://www.linkedin.com/in/pobtham-sudto-799a86282", icon: "linkedin", external: true },
    { key: "website", value: "pobtham178.github.io", href: "https://pobtham178.github.io", icon: "globe", external: true },
    { key: "github", value: "github.com/pobtham178", href: "https://github.com/pobtham178", icon: "github", external: true },
    { key: "location", valueKey: "location", href: null, icon: "pin" }
  ];

  /* ---------------------------------------------------------
     2b. Academic Transcript data (Silpakorn University)
         B.Eng. in Electronics and Computer System Engineering
         Attempted: 146 | Passed: 145 | Cumulative GPA: 3.44
     --------------------------------------------------------- */
  var TRANSCRIPT_PDF = "assets/transcript/Pobtham_Sudto_Transcript.pdf";
  var CERTIFICATES_PDF = "assets/certificates/Pobtham_Sudto_Certificates.pdf";

  var TRANSCRIPT_SUMMARY = {
    gpa: "3.44",
    creditsPassed: "145 / 146",
    totalCourses: 55
  };

  var GRADE_POINTS = {
    "A": 4.0, "B+": 3.5, "B": 3.0, "C+": 2.5, "C": 2.0, "D+": 1.5, "D": 1.0, "F": 0.0
  };

  var TRANSCRIPT_SEMESTERS = [
    {
      id: "2020-1",
      courses: [
        { code: "081101", title: "Thai for Communication", credits: 3, grade: "C+" },
        { code: "081102", title: "English for Everyday Use", credits: 3, grade: "C+" },
        { code: "511104", title: "Calculus for Engineers I", credits: 3, grade: "B" },
        { code: "513100", title: "General Chemistry", credits: 3, grade: "C+" },
        { code: "513105", title: "General Chemistry Laboratory", credits: 1, grade: "C" },
        { code: "514101", title: "General Physics I", credits: 3, grade: "B" },
        { code: "514103", title: "General Physics Laboratory I", credits: 1, grade: "B" },
        { code: "600121", title: "Network Technology and Communication", credits: 3, grade: "A" }
      ]
    },
    {
      id: "2020-2",
      courses: [
        { code: "081103", title: "English Skills Development", credits: 3, grade: "B+" },
        { code: "511105", title: "Calculus for Engineers II", credits: 3, grade: "C" },
        { code: "514102", title: "General Physics II", credits: 3, grade: "B+" },
        { code: "514104", title: "General Physics Laboratory II", credits: 1, grade: "B" },
        { code: "614201", title: "Engineering Drawing", credits: 3, grade: "B+" },
        { code: "618110", title: "Computer Programming for Engineers", credits: 3, grade: "A" },
        { code: "618120", title: "Fundamental of Electrical Engineering", credits: 3, grade: "A" },
        { code: "SU102", title: "Creative Silpakorn", credits: 3, grade: "A" }
      ]
    },
    {
      id: "2021-1",
      courses: [
        { code: "083104", title: "Sport Education", credits: 3, grade: "A" },
        { code: "600101", title: "Communicative English for Applied Science", credits: 3, grade: "B+" },
        { code: "618214", title: "Electrical Engineering Mathematics", credits: 3, grade: "B+" },
        { code: "618222", title: "Electric Circuit Analysis", credits: 3, grade: "B" },
        { code: "618223", title: "Basic Electrical and Electronic Laboratory", credits: 1, grade: "A" },
        { code: "618240", title: "Data Structures and Algorithms", credits: 3, grade: "B" },
        { code: "618250", title: "Digital Circuits and Logic Design", credits: 3, grade: "B" },
        { code: "618251", title: "Digital Circuits and Logic Design Laboratory", credits: 1, grade: "A" }
      ]
    },
    {
      id: "2021-2",
      courses: [
        { code: "084105", title: "World of Technology and Innovation", credits: 3, grade: "B+" },
        { code: "600102", title: "Technical English for Applied Science", credits: 3, grade: "A" },
        { code: "600119", title: "Electricity and Safety", credits: 3, grade: "A" },
        { code: "615112", title: "Engineering Mechanics", credits: 3, grade: "A" },
        { code: "618224", title: "Electronic Devices and Circuit Design", credits: 3, grade: "B+" },
        { code: "618225", title: "Electronic Engineering Laboratory", credits: 1, grade: "A" },
        { code: "618241", title: "Database Design and Programming for Engineers", credits: 3, grade: "D" },
        { code: "618242", title: "Computer System Architecture and Organization", credits: 3, grade: "B+" }
      ]
    },
    {
      id: "2022-1",
      courses: [
        { code: "464103", title: "Human and Education", credits: 3, grade: "A" },
        { code: "618311", title: "Statistics for Electrical Engineering", credits: 3, grade: "A" },
        { code: "618313", title: "Technical Computer Applications", credits: 1, grade: "A" },
        { code: "618344", title: "Introduction to Operating System Engineering", credits: 3, grade: "B+" },
        { code: "618352", title: "Microprocessors and Interfacing", credits: 3, grade: "C+" },
        { code: "618353", title: "Microprocessor and Interfacing Laboratory", credits: 1, grade: "B+" },
        { code: "618360", title: "Electromagnetic Fields and Waves", credits: 3, grade: "A" },
        { code: "618390", title: "Seminar", credits: 1, grade: "A" },
        { code: "620101", title: "Engineering Materials", credits: 3, grade: "C+" }
      ]
    },
    {
      id: "2022-2",
      courses: [
        { code: "618326", title: "Applications of System and Signal", credits: 1, grade: "B+" },
        { code: "618327", title: "Physics of Electronic Materials and Devices", credits: 3, grade: "B+" },
        { code: "618354", title: "Computer and Embedded Systems", credits: 3, grade: "B" },
        { code: "618361", title: "Principles of Communication Systems", credits: 3, grade: "B+" },
        { code: "618362", title: "Digital Signal Processing", credits: 3, grade: "B" },
        { code: "618370", title: "Instrumentation and Electrical Measurement", credits: 3, grade: "A" },
        { code: "618371", title: "Linear Control Systems", credits: 3, grade: "A" },
        { code: "618392", title: "Preparation for Cooperative Education", credits: 1, grade: "A" }
      ]
    },
    {
      id: "2022-S",
      courses: [
        { code: "618391", title: "Training", credits: 1, grade: "S" }
      ]
    },
    {
      id: "2023-1",
      courses: [
        { code: "618493", title: "Cooperative Education", credits: 9, grade: "A" }
      ]
    },
    {
      id: "2023-2",
      courses: [
        { code: "459262", title: "Walk and Run for Health", credits: 3, grade: "A" },
        { code: "618446", title: "Industrial Computer Systems", credits: 3, grade: "B+" },
        { code: "618494", title: "Electronics and Computer System Engineering Project for Cooperative", credits: 2, grade: "A" },
        { code: "618498", title: "Selected Topics in Electronics and Computer Engineering I", credits: 3, grade: "A" }
      ]
    }
  ];

  /* Inline SVG icons (no external icon library needed) */
  var ICONS = {
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4 7.3V17h16V7.3l-8 4.9Zm0-2.3L19.2 7H4.8L12 9.9Z"/>',
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/>',
    globe: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8ZM12 4.04A13.9 13.9 0 0 1 13.9 8h-3.8A13.9 13.9 0 0 1 12 4.04ZM4.26 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4h-3.4Zm.84 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4.4-3.6A15.7 15.7 0 0 0 8.1 8ZM12 19.96A13.9 13.9 0 0 1 10.1 16h3.8A13.9 13.9 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.16 5.6a15.7 15.7 0 0 0 1.4-3.6h3a8 8 0 0 1-4.4 3.6Zm1.84-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4h-3.4Z"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>',
    cap: '<path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.82 9.36V16L12 20l6.82-4v-3.64L12 16.09l-6.82-3.73Z"/>',
    doc: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.5V8h4.5L14 3.5ZM8 11v2h8v-2H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z"/>',
    external: '<path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"/>',
    download: '<path d="M12 3v10.17l3.59-3.58L17 11l-5 5-5-5 1.41-1.41L11 13.17V3h1ZM5 18h14v2H5v-2Z"/>',
    chevron: '<path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41Z"/>'
  };

  var STORAGE_KEY = "ps-lang";
  var currentLang = "th";
  var transcriptOpen = false;
  var selectedTerm = "all";

  /* ---------- Helpers ---------- */

  // Escape text before inserting it as HTML
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Resolve "a.b.c" against an object
  function lookup(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  function svg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  function tagList(items, extraClass) {
    return '<ul class="tags">' + items.map(function (t) {
      return '<li class="tag' + (extraClass ? " " + extraClass : "") + '">' + esc(t) + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Renderers for list-based sections ---------- */

  function renderAboutFacts(t) {
    document.getElementById("about-facts").innerHTML = t.about.facts.map(function (f) {
      return '<li><span class="fact-value">' + esc(f.value) + '</span><span class="fact-label">' + esc(f.label) + "</span></li>";
    }).join("");
  }

  function renderExperience(t) {
    document.getElementById("timeline").innerHTML = t.experience.items.map(function (job) {
      return '<li class="timeline-item"><article class="card">' +
        '<div class="tl-head"><div>' +
        '<h3 class="tl-role">' + esc(job.role) + "</h3>" +
        '<p class="tl-company">' + esc(job.company) + "</p>" +
        '</div><span class="tl-date">' + esc(job.date) + "</span></div>" +
        '<ul class="bullets">' + job.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        "</article></li>";
    }).join("");
  }

  function renderSkills(t) {
    document.getElementById("skills-grid").innerHTML = t.skills.groups.map(function (g) {
      return '<div class="card skill-card"><h3 class="card-title">' + esc(g.name) + "</h3>" +
        tagList(g.items, g.soft ? "tag-soft" : "") + "</div>";
    }).join("");
  }

  function renderEducation(t) {
    document.getElementById("education-list").innerHTML = t.education.items.map(function (e) {
      return '<article class="card edu-card">' +
        '<div class="edu-icon">' + svg("cap") + "</div>" +
        "<div>" +
        '<h3 class="edu-degree">' + esc(e.degree) + "</h3>" +
        '<p class="edu-school">' + esc(e.school) + "</p>" +
        (e.honor ? '<span class="edu-honor">' + esc(e.honor) + "</span>" : "") +
        "</div>" +
        '<span class="tl-date">' + esc(e.date) + "</span>" +
        "</article>";
    }).join("");
  }

  function calcTermStats(courses) {
    var totalCredits = 0;
    var gpaCredits = 0;
    var totalPoints = 0;
    courses.forEach(function (c) {
      totalCredits += c.credits;
      if (Object.prototype.hasOwnProperty.call(GRADE_POINTS, c.grade)) {
        gpaCredits += c.credits;
        totalPoints += c.credits * GRADE_POINTS[c.grade];
      }
    });
    return {
      credits: totalCredits,
      gpa: gpaCredits > 0 ? (totalPoints / gpaCredits).toFixed(2) : null
    };
  }

  function gradeClass(grade) {
    if (grade === "A") return "grade-a";
    if (grade === "B+" || grade === "B") return "grade-b";
    if (grade === "S") return "grade-s";
    return "grade-other";
  }

  function renderTranscript(t) {
    var container = document.getElementById("transcript-container");
    if (!container) return;
    var tr = t.transcript;

    var tabsHtml =
      '<button type="button" class="semester-tab' + (selectedTerm === "all" ? " is-active" : "") + '" data-term="all">' +
      esc(tr.allTerms) + "</button>" +
      TRANSCRIPT_SEMESTERS.map(function (sem) {
        var meta = tr.terms[sem.id];
        return '<button type="button" class="semester-tab' + (selectedTerm === sem.id ? " is-active" : "") + '" data-term="' + esc(sem.id) + '">' +
          esc(meta ? meta.label : sem.id) + "</button>";
      }).join("");

    var visibleTerms = selectedTerm === "all"
      ? TRANSCRIPT_SEMESTERS
      : TRANSCRIPT_SEMESTERS.filter(function (sem) { return sem.id === selectedTerm; });

    var tablesHtml = visibleTerms.map(function (sem) {
      var meta = tr.terms[sem.id];
      var stats = calcTermStats(sem.courses);
      var rows = sem.courses.map(function (c) {
        return "<tr>" +
          '<td class="col-code">' + esc(c.code) + "</td>" +
          '<td class="col-title">' + esc(c.title) + "</td>" +
          '<td class="col-credits">' + esc(c.credits) + "</td>" +
          '<td class="col-grade"><span class="grade-badge ' + gradeClass(c.grade) + '">' + esc(c.grade) + "</span></td>" +
          "</tr>";
      }).join("");

      return '<div class="semester-block">' +
        '<div class="semester-head">' +
        '<h4 class="semester-title">' + esc(meta ? meta.full : sem.id) + "</h4>" +
        '<div class="semester-meta">' +
        '<span>' + esc(tr.termCredits) + ": <strong>" + esc(stats.credits) + "</strong></span>" +
        (stats.gpa ? '<span>' + esc(tr.termGpa) + ": <strong>" + esc(stats.gpa) + "</strong></span>" : "") +
        "</div>" +
        "</div>" +
        '<div class="table-scroll">' +
        '<table class="transcript-table">' +
        "<thead><tr>" +
        '<th class="col-code">' + esc(tr.colCode) + "</th>" +
        '<th class="col-title">' + esc(tr.colTitle) + "</th>" +
        '<th class="col-credits">' + esc(tr.colCredits) + "</th>" +
        '<th class="col-grade">' + esc(tr.colGrade) + "</th>" +
        "</tr></thead>" +
        "<tbody>" + rows + "</tbody>" +
        "</table>" +
        "</div>" +
        "</div>";
    }).join("");

    container.innerHTML =
      '<div class="card transcript-card">' +
        '<div class="transcript-header">' +
          '<div class="transcript-title-wrap">' +
            '<div class="transcript-icon">' + svg("doc") + "</div>" +
            "<div>" +
              '<h3 class="transcript-title">' + esc(tr.title) + "</h3>" +
              '<p class="transcript-subtitle">' + esc(tr.subtitle) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="transcript-actions">' +
            '<a class="btn btn-primary btn-sm" href="' + esc(TRANSCRIPT_PDF) + '" target="_blank" rel="noopener noreferrer">' +
              '<span class="btn-icon">' + svg("external") + "</span>" +
              "<span>" + esc(tr.viewPdf) + "</span>" +
            "</a>" +
            '<a class="btn btn-outline btn-sm" href="' + esc(TRANSCRIPT_PDF) + '" download>' +
              '<span class="btn-icon">' + svg("download") + "</span>" +
              "<span>" + esc(tr.downloadPdf) + "</span>" +
            "</a>" +
            '<button type="button" class="btn btn-outline btn-sm transcript-toggle" id="transcript-toggle" aria-expanded="' + String(transcriptOpen) + '" aria-controls="transcript-body">' +
              "<span>" + esc(transcriptOpen ? tr.hideBtn : tr.showBtn) + "</span>" +
              '<span class="toggle-chevron' + (transcriptOpen ? " is-open" : "") + '">' + svg("chevron") + "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
        '<dl class="transcript-stats">' +
          '<div class="stat-pill stat-pill-accent"><dt>' + esc(tr.gpaLabel) + "</dt><dd>" + esc(TRANSCRIPT_SUMMARY.gpa) + "</dd></div>" +
          '<div class="stat-pill"><dt>' + esc(tr.creditsLabel) + "</dt><dd>" + esc(TRANSCRIPT_SUMMARY.creditsPassed) + "</dd></div>" +
          '<div class="stat-pill"><dt>' + esc(tr.coursesLabel) + "</dt><dd>" + esc(TRANSCRIPT_SUMMARY.totalCourses) + "</dd></div>" +
          '<div class="stat-pill"><dt>' + esc(tr.honorLabel) + "</dt><dd>" + esc(tr.honorValue) + "</dd></div>" +
        "</dl>" +
        '<div class="transcript-body' + (transcriptOpen ? " is-open" : "") + '" id="transcript-body"' + (transcriptOpen ? "" : " hidden") + ">" +
          '<div class="semester-tabs" role="tablist" aria-label="Semesters">' + tabsHtml + "</div>" +
          tablesHtml +
          '<p class="transcript-note">' + esc(tr.note) + "</p>" +
        "</div>" +
      "</div>";

    var toggleBtn = document.getElementById("transcript-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        transcriptOpen = !transcriptOpen;
        renderTranscript(I18N[currentLang]);
      });
    }

    container.querySelectorAll(".semester-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedTerm = btn.getAttribute("data-term") || "all";
        renderTranscript(I18N[currentLang]);
      });
    });
  }

  function renderCredentials(t) {
    var cr = t.credentials;
    document.getElementById("lang-list").innerHTML = cr.langItems.map(function (l) {
      return '<li><span class="lang-name">' + esc(l.name) + '</span><span class="lang-level">' + esc(l.level) + "</span></li>";
    }).join("");

    var certActions = document.getElementById("cert-actions");
    if (certActions) {
      certActions.innerHTML =
        '<a class="btn btn-primary btn-sm" href="' + esc(CERTIFICATES_PDF) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="btn-icon">' + svg("external") + "</span>" +
          "<span>" + esc(cr.viewPdf) + "</span>" +
        "</a>" +
        '<a class="btn btn-outline btn-sm" href="' + esc(CERTIFICATES_PDF) + '" download>' +
          '<span class="btn-icon">' + svg("download") + "</span>" +
          "<span>" + esc(cr.downloadPdf) + "</span>" +
        "</a>";
    }

    document.getElementById("cert-list").innerHTML = cr.certItems.map(function (c) {
      var pageUrl = CERTIFICATES_PDF + "#page=" + c.page;
      return '<li class="cert-item">' +
        '<div class="cert-info">' +
          '<span class="cert-name">' + esc(c.title) + "</span>" +
          '<span class="cert-meta">' + esc(c.meta) + "</span>" +
        "</div>" +
        '<a class="cert-link" href="' + esc(pageUrl) + '" target="_blank" rel="noopener noreferrer" title="' + esc(cr.openPage) + '">' +
          esc(cr.openPage) +
        "</a>" +
      "</li>";
    }).join("");
  }

  function renderProjects(t) {
    document.getElementById("projects-grid").innerHTML = t.projects.items.map(function (p) {
      var linkHtml = p.link
        ? '<div class="project-actions"><a class="project-link" href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="btn-icon">' + svg("external") + "</span>" +
            "<span>" + esc(t.projects.viewSlides) + "</span>" +
          "</a></div>"
        : "";
      return '<article class="card project-card">' +
        '<h3 class="card-title">' + esc(p.name) + "</h3>" +
        "<p>" + esc(p.desc) + "</p>" +
        '<div class="project-footer">' +
          tagList(p.tech) +
          linkHtml +
        "</div>" +
        "</article>";
    }).join("");
  }

  function renderContact(t) {
    document.getElementById("contact-grid").innerHTML = CONTACTS.map(function (c) {
      var value = c.valueKey ? lookup(t, c.valueKey) : c.value;
      var isPlaceholder = !value;
      var inner =
        '<span class="contact-icon">' + svg(c.icon) + "</span>" +
        '<span class="contact-text"><span class="contact-label">' + esc(t.contact[c.key]) + "</span>" +
        '<span class="contact-value">' + esc(isPlaceholder ? t.contact.placeholder : value) + "</span></span>";

      if (c.href && !isPlaceholder) {
        var ext = c.external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return '<a class="contact-item" href="' + esc(c.href) + '"' + ext + ">" + inner + "</a>";
      }
      return '<div class="contact-item' + (isPlaceholder ? " is-placeholder" : "") + '">' + inner + "</div>";
    }).join("");
  }

  /* ---------- Apply a language ---------- */
  function setLanguage(lang) {
    if (!I18N[lang]) lang = "th";
    currentLang = lang;
    var t = I18N[lang];

    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Simple text nodes marked with data-i18n="path.to.key"
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = lookup(t, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    // List-based sections
    renderAboutFacts(t);
    renderExperience(t);
    renderSkills(t);
    renderEducation(t);
    renderTranscript(t);
    renderCredentials(t);
    renderProjects(t);
    renderContact(t);

    // Language toggle state
    var toggle = document.getElementById("lang-toggle");
    toggle.setAttribute("aria-label", t.meta.langButton);
    toggle.querySelectorAll(".lang-opt").forEach(function (opt) {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
    });
    updateMenuLabel();

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage may be blocked (e.g. file://) */ }
  }

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("nav-links");

  function updateMenuLabel() {
    var open = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.setAttribute("aria-label", open ? I18N[currentLang].nav.closeMenu : I18N[currentLang].nav.openMenu);
  }

  function setMenu(open) {
    hamburger.setAttribute("aria-expanded", String(open));
    navLinks.classList.toggle("open", open);
    updateMenuLabel();
  }

  hamburger.addEventListener("click", function () {
    setMenu(hamburger.getAttribute("aria-expanded") !== "true");
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav")) setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ---------- Language toggle ---------- */
  document.getElementById("lang-toggle").addEventListener("click", function () {
    setLanguage(currentLang === "th" ? "en" : "th");
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Fade-in on scroll (respects reduced motion) ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Highlight the active nav link ---------- */
  var linkMap = {};
  navLinks.querySelectorAll("a").forEach(function (a) { linkMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(linkMap).forEach(function (id) { linkMap[id].classList.remove("active"); });
        if (linkMap[entry.target.id]) linkMap[entry.target.id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Init: saved language, default Thai ---------- */
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  setLanguage(saved || "th");
})();
