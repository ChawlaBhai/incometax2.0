'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, Send, CheckCircle2, ShieldCheck, Download, Languages, Info, ArrowRight, FileText, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';

// Define the conversation tree structure
type MessageType = {
  id: string;
  sender: 'bot' | 'user';
  text: { en: string; hi: string };
  isActionable?: boolean;
  options?: { id: string; label: { en: string; hi: string }, nextNode: string }[];
  fileAttachment?: { 
    name: string; 
    size: string; 
    type: 'pdf' | 'link';
    docData?: {
      title: string;
      watermark: string;
      grossIncome: string;
      exemptions: string;
      taxableIncome: string;
      taxPayable: string;
      taxPaid: string;
      balance: string;
      balanceLabel: string;
      balanceColor: string;
    };
  };
};

// Complex conversation tree simulating different user paths
const conversationTree: Record<string, MessageType> = {
  node1: {
    id: 'node1',
    sender: 'bot',
    text: {
      en: "Namaste! 🙏 I'm your Auto-ITR Copilot. I've automatically analyzed your PAN data, Form 16, and AIS for FY 2026-27. Based on the New Tax Regime, I have drafted your ITR-1. Your computed tax liability is ₹45,200, and you have already paid ₹40,000 via TDS. Due Tax: ₹5,200. Would you like to review the drafted ITR?",
      hi: "नमस्ते! 🙏 मैं आपका Auto-ITR Copilot हूँ। मैंने FY 2026-27 के लिए आपके PAN डेटा, Form 16 और AIS का स्वचालित रूप से विश्लेषण किया है। नई कर व्यवस्था के आधार पर, मैंने आपका ITR-1 ड्राफ्ट किया है। आपकी कर देयता ₹45,200 है, और आपने पहले ही TDS के माध्यम से ₹40,000 का भुगतान कर दिया है। देय कर: ₹5,200. क्या आप ड्राफ्ट किए गए ITR की समीक्षा करना चाहेंगे?"
    },
    isActionable: true,
    options: [
      { id: 'opt1_1', label: { en: "Yes, show me the preview", hi: "हाँ, मुझे प्रीव्यू दिखाएं" }, nextNode: 'node_preview' },
      { id: 'opt1_2', label: { en: "Wait, I have deductions to add", hi: "रुकिए, मुझे कुछ कटौतियां जोड़नी हैं" }, nextNode: 'node_add_deductions' }
    ]
  },
  node_preview: {
    id: 'node_preview',
    sender: 'bot',
    text: {
      en: "Here is the summary of your drafted ITR-1. Gross Income: ₹15,00,000. Exemptions: ₹0. Tax: ₹45,200. TDS: ₹40,000. Balance Due: ₹5,200. Does this look correct, or would you like to suggest changes?",
      hi: "यहाँ आपके ड्राफ्ट किए गए ITR-1 का सारांश है। सकल आय: ₹15,00,000। छूट: ₹0। कर: ₹45,200। टीडीएस: ₹40,000। शेष देय: ₹5,200। क्या यह सही लग रहा है, या आप कुछ बदलाव सुझाना चाहेंगे?"
    },
    fileAttachment: { 
      name: "Draft_ITR1_NewRegime.pdf", 
      size: "45 KB", 
      type: "pdf",
      docData: {
        title: "DRAFT ITR-1 (NEW REGIME)",
        watermark: "DRAFT ITR",
        grossIncome: "₹15,00,000",
        exemptions: "₹0",
        taxableIncome: "₹15,00,000",
        taxPayable: "₹45,200",
        taxPaid: "₹40,000",
        balance: "₹5,200",
        balanceLabel: "Balance Tax Due",
        balanceColor: "text-red-600"
      }
    },
    isActionable: true,
    options: [
      { id: 'opt2_1', label: { en: "Looks perfect, let's file it", hi: "बिल्कुल सही है, चलिए फाइल करते हैं" }, nextNode: 'node_filing_process' },
      { id: 'opt2_2', label: { en: "I want to change to Old Regime", hi: "मैं पुरानी व्यवस्था में बदलना चाहता हूँ" }, nextNode: 'node_old_regime' },
      { id: 'opt2_3', label: { en: "My salary income is wrong", hi: "मेरी वेतन आय गलत है" }, nextNode: 'node_manual_edit' }
    ]
  },
  node_manual_edit: {
    id: 'node_manual_edit',
    sender: 'bot',
    text: {
      en: "I see. If your employer reported a different salary in Form 16, we can raise a dispute directly from here. Do you want to flag the salary mismatch to your employer (Tech Corp India)?",
      hi: "मैं समझता हूँ। यदि आपके नियोक्ता ने फॉर्म 16 में अलग वेतन की रिपोर्ट की है, तो हम सीधे यहाँ से विवाद उठा सकते हैं। क्या आप अपने नियोक्ता (Tech Corp India) को वेतन बेमेल के बारे में सूचित करना चाहते हैं?"
    },
    isActionable: true,
    options: [
      { id: 'opt_manual_1', label: { en: "Yes, raise dispute", hi: "हाँ, विवाद उठाएं" }, nextNode: 'node_dispute_raised' },
      { id: 'opt_manual_2', label: { en: "No, nevermind. Let's file it.", hi: "नहीं, रहने दें। इसे फाइल करें।" }, nextNode: 'node_filing_process' }
    ]
  },
  node_dispute_raised: {
    id: 'node_dispute_raised',
    sender: 'bot',
    text: {
      en: "Dispute raised successfully with your employer. We have paused your Auto-ITR filing. We will notify you on WhatsApp once your employer resolves the discrepancy.",
      hi: "आपके नियोक्ता के पास सफलतापूर्वक विवाद उठाया गया। हमने आपकी Auto-ITR फाइलिंग रोक दी है। जब आपका नियोक्ता विसंगति को हल कर लेगा, तो हम आपको WhatsApp पर सूचित करेंगे।"
    }
  },
  node_old_regime: {
    id: 'node_old_regime',
    sender: 'bot',
    text: {
      en: "Switching to Old Regime... I noticed you have ₹1,50,000 under 80C (PF + LIC) from your AIS. Your new tax liability is ₹52,000. Balance Due: ₹12,000. Wait, the New Regime is better for you! Do you still want to stick to the Old Regime?",
      hi: "पुरानी व्यवस्था में बदल रहे हैं... मैंने देखा कि आपके AIS से 80C के तहत आपके पास ₹1,50,000 हैं। आपकी नई कर देयता ₹52,000 है। शेष देय: ₹12,000. रुकिए, नई व्यवस्था आपके लिए बेहतर है! क्या आप अभी भी पुरानी व्यवस्था पर बने रहना चाहते हैं?"
    },
    isActionable: true,
    options: [
      { id: 'opt2_old_1', label: { en: "No, take me back to New Regime", hi: "नहीं, मुझे नई व्यवस्था में वापस ले चलो" }, nextNode: 'node_preview' },
      { id: 'opt2_old_2', label: { en: "I want to add Medical Insurance (80D)", hi: "मैं चिकित्सा बीमा (80D) जोड़ना चाहता हूँ" }, nextNode: 'node_add_80d' }
    ]
  },
  node_add_80d: {
    id: 'node_add_80d',
    sender: 'bot',
    text: {
      en: "Understood. Please upload your health insurance premium receipt or enter the amount paid (up to ₹25,000 for self).",
      hi: "समझ गया। कृपया अपनी स्वास्थ्य बीमा प्रीमियम रसीद अपलोड करें या भुगतान की गई राशि दर्ज करें (स्वयं के लिए ₹25,000 तक)।"
    },
    isActionable: true,
    options: [
      { id: 'opt_80d', label: { en: "[Simulate Receipt Upload]", hi: "[रसीद अपलोड का अनुकरण करें]" }, nextNode: 'node_80d_success' }
    ]
  },
  node_80d_success: {
    id: 'node_80d_success',
    sender: 'bot',
    text: {
      en: "Receipt scanned successfully! ₹25,000 deduction applied under 80D. Your new tax liability is ₹44,500. Balance Due: ₹4,500. This is now better than the New Regime! Shall we file this?",
      hi: "रसीद सफलतापूर्वक स्कैन की गई! 80D के तहत ₹25,000 की कटौती लागू की गई। आपकी नई कर देयता ₹44,500 है। शेष देय: ₹4,500। यह अब नई व्यवस्था से बेहतर है! क्या हम इसे फाइल करें?"
    },
    isActionable: true,
    options: [
      { id: 'opt_file_old', label: { en: "Yes, file it now", hi: "हाँ, इसे अभी फाइल करें" }, nextNode: 'node_filing_process_old' }
    ]
  },
  node_add_deductions: {
    id: 'node_add_deductions',
    sender: 'bot',
    text: {
      en: "No problem. Are you looking to add HRA, Medical Insurance (80D), or Education Loan Interest (80E)? Note: To claim these, we must switch to the Old Regime.",
      hi: "कोई बात नहीं। क्या आप HRA, चिकित्सा बीमा (80D), या शिक्षा ऋण ब्याज (80E) जोड़ना चाह रहे हैं? ध्यान दें: इनका दावा करने के लिए, हमें पुरानी व्यवस्था में बदलना होगा।"
    },
    isActionable: true,
    options: [
      { id: 'opt3_1', label: { en: "Add HRA", hi: "HRA जोड़ें" }, nextNode: 'node_hra_process' },
      { id: 'opt3_2', label: { en: "Nevermind, go back to preview", hi: "कोई बात नहीं, प्रीव्यू पर वापस जाएँ" }, nextNode: 'node_preview' }
    ]
  },
  node_hra_process: {
    id: 'node_hra_process',
    sender: 'bot',
    text: {
      en: "To claim HRA, please upload your rent receipts or enter the total rent paid for FY 2026-27.",
      hi: "HRA का दावा करने के लिए, कृपया अपनी किराया रसीदें अपलोड करें या FY 2026-27 के लिए भुगतान किया गया कुल किराया दर्ज करें।"
    },
    isActionable: true,
    options: [
      { id: 'opt4_1', label: { en: "[Simulate Upload]", hi: "[अपलोड का अनुकरण करें]" }, nextNode: 'node_hra_success' }
    ]
  },
  node_hra_success: {
    id: 'node_hra_success',
    sender: 'bot',
    text: {
      en: "Receipts analyzed. HRA exemption of ₹85,000 applied. Your new tax liability under Old Regime is ₹38,000. Since you paid ₹40,000 in TDS, you are now eligible for a Refund of ₹2,000! 🎉 Shall we file?",
      hi: "रसीदों का विश्लेषण किया गया। ₹85,000 की HRA छूट लागू की गई। पुरानी व्यवस्था के तहत आपकी नई कर देयता ₹38,000 है। चूँकि आपने TDS में ₹40,000 का भुगतान किया है, अब आप ₹2,000 के रिफंड के पात्र हैं! 🎉 क्या हम फाइल करें?"
    },
    isActionable: true,
    options: [
      { id: 'opt_file_refund', label: { en: "Yes, file for Refund!", hi: "हाँ, रिफंड के लिए फाइल करें!" }, nextNode: 'node_filing_refund' }
    ]
  },
  node_filing_process: {
    id: 'node_filing_process',
    sender: 'bot',
    text: {
      en: "Perfect. Verifying your Aadhaar OTP via e-KYC in the background... Done! ✅ Your ITR-1 has been successfully e-verified. However, you have a Balance Due of ₹5,200. Please pay this amount to complete the filing process.",
      hi: "बहुत बढ़िया। बैकग्राउंड में ई-केवाईसी के माध्यम से आपके आधार ओटीपी का सत्यापन किया जा रहा है... हो गया! ✅ आपका ITR-1 सफलतापूर्वक ई-सत्यापित हो गया है। हालाँकि, आपका ₹5,200 शेष देय है। कृपया फाइलिंग प्रक्रिया को पूरा करने के लिए इस राशि का भुगतान करें।"
    },
    fileAttachment: { name: "Pay Tax Link - ePay", size: "External", type: "link" },
    isActionable: true,
    options: [
      { id: 'opt_pay', label: { en: "Paid via UPI", hi: "UPI के माध्यम से भुगतान किया गया" }, nextNode: 'node_final_success' }
    ]
  },
  node_filing_process_old: {
    id: 'node_filing_process_old',
    sender: 'bot',
    text: {
      en: "Perfect. Verifying your Aadhaar OTP via e-KYC in the background... Done! ✅ Your ITR-1 has been successfully e-verified. However, you have a Balance Due of ₹4,500. Please pay this amount to complete the filing process.",
      hi: "बहुत बढ़िया। बैकग्राउंड में ई-केवाईसी के माध्यम से आपके आधार ओटीपी का सत्यापन किया जा रहा है... हो गया! ✅ आपका ITR-1 सफलतापूर्वक ई-सत्यापित हो गया है। हालाँकि, आपका ₹4,500 शेष देय है। कृपया फाइलिंग प्रक्रिया को पूरा करने के लिए इस राशि का भुगतान करें।"
    },
    fileAttachment: { name: "Pay Tax Link - ePay", size: "External", type: "link" },
    isActionable: true,
    options: [
      { id: 'opt_pay_old', label: { en: "Paid via UPI", hi: "UPI के माध्यम से भुगतान किया गया" }, nextNode: 'node_final_success' }
    ]
  },
  node_filing_refund: {
    id: 'node_filing_refund',
    sender: 'bot',
    text: {
      en: "Filing in progress... e-KYC verified! ✅ Success! Your ITR-1 is filed. Your refund of ₹2,000 will be credited to your verified bank account (HDFC ****4321) within 7-10 working days. The acknowledgment is attached.",
      hi: "फाइलिंग प्रगति पर है... ई-केवाईसी सत्यापित! ✅ सफलता! आपका ITR-1 फाइल हो गया है। आपका ₹2,000 का रिफंड 7-10 कार्य दिवसों के भीतर आपके सत्यापित बैंक खाते (HDFC ****4321) में जमा कर दिया जाएगा। पावती संलग्न है।"
    },
    fileAttachment: { name: "ITR-V_Acknowledgment.pdf", size: "65 KB", type: "pdf" }
  },
  node_final_success: {
    id: 'node_final_success',
    sender: 'bot',
    text: {
      en: "Payment confirmed! 🎉 Your ITR for FY 2026-27 is officially filed and completed. There is no further action required from your side. The official ITR-V acknowledgment is attached below.",
      hi: "भुगतान की पुष्टि हो गई! 🎉 FY 2026-27 के लिए आपका ITR आधिकारिक तौर पर फाइल हो गया है। आपकी ओर से आगे कोई कार्रवाई आवश्यक नहीं है। आधिकारिक ITR-V पावती नीचे संलग्न है।"
    },
    fileAttachment: { name: "ITR-V_Acknowledgment.pdf", size: "65 KB", type: "pdf" }
  }
};

export default function AutoITR() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [chatHistory, setChatHistory] = useState<MessageType[]>([]);
  const [currentNode, setCurrentNode] = useState<string>('node1');
  const [isTyping, setIsTyping] = useState(false);
  const [previewPdf, setPreviewPdf] = useState<string | null>(null);
  const [selectedDocData, setSelectedDocData] = useState<any>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Initialize chat
  useEffect(() => {
    setChatHistory([conversationTree['node1']]);
  }, []);

  // Auto-scroll to bottom of chat without scrolling the entire page
  useEffect(() => {
    if (chatContainerRef.current) {
      const { scrollHeight, clientHeight } = chatContainerRef.current;
      chatContainerRef.current.scrollTo({
        top: scrollHeight - clientHeight,
        behavior: 'smooth'
      });
    }
  }, [chatHistory.length, isTyping]);

  const handleOptionClick = (option: any) => {
    // 1. Add user's selection to chat
    const userMessage: MessageType = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: { en: option.label.en, hi: option.label.hi }
    };
    
    // Remove action options from previous bot message so they can't be clicked again
    const updatedHistory = chatHistory.map(msg => 
      msg.id === currentNode ? { ...msg, isActionable: false } : msg
    );
    
    setChatHistory([...updatedHistory, userMessage]);
    setCurrentNode(option.nextNode);
    setIsTyping(true);

    // 2. Simulate bot typing delay, then push next node
    setTimeout(() => {
      setIsTyping(false);
      setChatHistory(prev => [...prev, conversationTree[option.nextNode]]);
    }, 1500);
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'hi' : 'en');
  };

  const resetChat = () => {
    setCurrentNode('node1');
    setChatHistory([conversationTree['node1']]);
  };

  const handleAttachmentClick = (attachment: any) => {
    if (attachment.type === 'pdf') {
      setPreviewPdf(attachment.name);
      setSelectedDocData(attachment.docData || {
        title: "DRAFT ITR-1 (NEW REGIME)",
        watermark: "DRAFT ITR",
        grossIncome: "₹15,00,000",
        exemptions: "₹0",
        taxableIncome: "₹15,00,000",
        taxPayable: "₹45,200",
        taxPaid: "₹40,000",
        balance: "₹5,200",
        balanceLabel: "Balance Tax Due",
        balanceColor: "text-red-600"
      });
    } else {
      // Mock payment link click
      alert('Redirecting to e-Pay Tax portal...');
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-4 md:py-8 w-full flex-1 flex flex-col h-[calc(100vh-120px)] md:h-[calc(100vh-100px)] min-h-[600px] md:min-h-[700px]">
        
        {/* Header with Pitch Info */}
        <div className="mb-4 md:mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              Auto-ITR Copilot
              <div className="relative inline-block group/info ml-2">
                <Info className="w-4 h-4 md:w-5 md:h-5 text-itd-orange cursor-pointer" />
                <div className="absolute hidden group-hover/info:block z-50 w-64 md:w-72 p-3 mt-2 text-xs text-white bg-gray-900 rounded shadow-lg left-0 top-full pointer-events-none">
                  <strong className="block mb-1">Vision: Financial Inclusion & AI</strong>
                  The majority of rural users are intimidated by complex forms. By linking to their WhatsApp, we can provide a multilingual AI that pre-fills forms based on backend data (AIS/Form16) and files in 1 click, completely bypassing the need for a CA.
                </div>
              </div>
            </h1>
            <p className="text-sm md:text-base text-gray-500">Multilingual AI assistant for 1-click filing.</p>
          </div>
          
          <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
            <button 
              onClick={toggleLanguage}
              className="flex-1 md:flex-none justify-center items-center flex gap-1.5 md:gap-2 bg-blue-50 text-itd-blue px-3 py-2 md:px-4 md:py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-blue-100 transition-colors"
            >
              <Languages className="w-3 h-3 md:w-4 md:h-4" />
              {lang === 'en' ? 'Switch to Hindi (हिंदी)' : 'Switch to English'}
            </button>
            <button 
              onClick={resetChat}
              className="text-xs md:text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap"
            >
              Reset Chat
            </button>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col relative">
          
          {/* WhatsApp style header */}
          <div className="bg-[#1c2b59] p-3 md:p-4 flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 md:w-6 md:h-6 text-[#1c2b59]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm md:text-base flex items-center gap-1">
                Income Tax Dept AI <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-green-400" />
              </div>
              <div className="text-blue-200 text-[10px] md:text-xs">Official Copilot • Online</div>
            </div>
          </div>

          {/* Chat Messages */}
          <div 
            ref={chatContainerRef}
            className="flex-1 p-6 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-50 space-y-6"
          >
            
            <div className="flex justify-center mb-6">
              <span className="bg-orange-100 text-orange-800 text-xs px-3 py-1 rounded-full font-medium">
                {lang === 'en' ? 'End-to-end encrypted connection' : 'एंड-टू-एंड एन्क्रिप्टेड कनेक्शन'}
              </span>
            </div>

            <AnimatePresence initial={false}>
              {chatHistory.map((msg, index) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[95%] md:max-w-[75%] flex gap-2 md:gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full shrink-0 flex items-center justify-center mt-1 shadow-sm ${msg.sender === 'user' ? 'bg-itd-orange text-white' : 'bg-[#1c2b59] text-white'}`}>
                      {msg.sender === 'user' ? <User className="w-3 h-3 md:w-4 md:h-4" /> : <Bot className="w-3 h-3 md:w-4 md:h-4" />}
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className={`p-3 md:p-4 rounded-2xl shadow-sm text-sm md:text-[15px] leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-itd-orange text-white rounded-tr-none' 
                          : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                      }`}>
                        {msg.text[lang]}
                        
                        {msg.fileAttachment && (
                          <div 
                            onClick={() => handleAttachmentClick(msg.fileAttachment)}
                            className="mt-3 md:mt-4 p-2 md:p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded flex items-center justify-center ${msg.fileAttachment.type === 'pdf' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                {msg.fileAttachment.type === 'pdf' ? <FileText className="w-3 h-3 md:w-4 md:h-4" /> : <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />}
                              </div>
                              <div>
                                <div className="text-sm font-bold text-gray-900">{msg.fileAttachment.name}</div>
                                <div className="text-xs text-gray-500">{msg.fileAttachment.size}</div>
                              </div>
                            </div>
                            {msg.fileAttachment.type === 'pdf' ? <Download className="w-5 h-5 text-gray-400" /> : <ArrowRight className="w-5 h-5 text-blue-500" />}
                          </div>
                        )}
                      </div>

                      {/* Actionable Options */}
                      {msg.isActionable && msg.options && (
                        <div className="flex flex-wrap gap-2 mt-1">
                          {msg.options.map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => handleOptionClick(opt)}
                              className="bg-white border border-[#1c2b59] text-[#1c2b59] hover:bg-[#1c2b59] hover:text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm flex items-center gap-1"
                            >
                              {opt.label[lang]} <ArrowRight className="w-3 h-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full shrink-0 flex items-center justify-center mt-1 shadow-sm bg-[#1c2b59] text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-4 rounded-2xl shadow-sm bg-white border border-gray-200 rounded-tl-none flex items-center gap-1 w-16 h-12">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Fake Input Area */}
          <div className="p-4 bg-white border-t border-gray-200 flex items-center gap-4">
            <div className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm text-gray-500 cursor-not-allowed">
              {lang === 'en' ? 'Select an option above to reply...' : 'उत्तर देने के लिए ऊपर से एक विकल्प चुनें...'}
            </div>
            <button className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 cursor-not-allowed shrink-0">
              <Send className="w-5 h-5 ml-1" />
            </button>
          </div>

        </div>
      </div>
      
      {/* Document Preview Modal */}
      <AnimatePresence>
        {previewPdf && selectedDocData && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="p-4 bg-[#1c2b59] text-white flex justify-between items-center">
                <div className="font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  {previewPdf}
                </div>
                <button 
                  onClick={() => setPreviewPdf(null)}
                  className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-sm font-medium transition-colors"
                >
                  Close Preview
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 bg-gray-100">
                <div className="bg-white mx-auto w-full max-w-3xl shadow-md min-h-[800px] p-12 border border-gray-200 relative">
                  {/* Mock Watermark */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                    <div className="text-8xl font-bold transform -rotate-45 text-center leading-tight">
                      {selectedDocData.watermark}
                    </div>
                  </div>
                  
                  {/* Mock Content */}
                  <div className="text-center border-b-2 border-gray-900 pb-6 mb-8 relative z-10">
                    <h2 className="text-2xl font-bold font-serif mb-2">INDIAN INCOME TAX RETURN</h2>
                    <h3 className="text-lg font-bold">{selectedDocData.title}</h3>
                    <div className="text-sm mt-2">For individuals being a resident (other than not ordinarily resident) having total income upto Rs.50 lakh, having Income from Salaries, one house property, other sources (Interest etc.), and agricultural income upto Rs.5 thousand</div>
                    <div className="mt-4 font-bold">Assessment Year: 2027-28</div>
                  </div>
                  
                  <div className="space-y-6 relative z-10">
                    <div>
                      <div className="font-bold text-lg border-b border-gray-300 pb-2 mb-4 bg-gray-50 px-2">PART A - GENERAL INFORMATION</div>
                      <div className="grid grid-cols-2 gap-y-4 px-2 text-sm">
                        <div><span className="font-semibold text-gray-600">PAN:</span> ABCDE1234F</div>
                        <div><span className="font-semibold text-gray-600">Name:</span> JOHN DOE</div>
                        <div><span className="font-semibold text-gray-600">Aadhaar Number:</span> XXXX XXXX 1234</div>
                        <div><span className="font-semibold text-gray-600">Filing Status:</span> Under Section 139(1)</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-bold text-lg border-b border-gray-300 pb-2 mb-4 bg-gray-50 px-2">PART B - GROSS TOTAL INCOME & DEDUCTIONS</div>
                      <div className="space-y-3 px-2 text-sm">
                        <div className="flex justify-between items-center border-b border-dotted border-gray-300 pb-2">
                          <span>B1. Gross Salary / Income</span>
                          <span className="font-bold">{selectedDocData.grossIncome}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-dotted border-gray-300 pb-2">
                          <span>B2. Less: Deductions / Exemptions (80C, 80D, HRA etc)</span>
                          <span className="font-bold text-blue-600">-{selectedDocData.exemptions}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-300 pb-2 bg-blue-50 px-2 mt-2">
                          <span className="font-bold">B3. Total Taxable Income</span>
                          <span className="font-bold text-lg">{selectedDocData.taxableIncome}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="font-bold text-lg border-b border-gray-300 pb-2 mb-4 bg-gray-50 px-2">PART C - COMPUTATION OF TAX PAYABLE</div>
                      <div className="space-y-3 px-2 text-sm">
                        <div className="flex justify-between items-center border-b border-dotted border-gray-300 pb-2">
                          <span>C1. Tax Payable on Total Income</span>
                          <span className="font-bold">{selectedDocData.taxPayable}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-dotted border-gray-300 pb-2">
                          <span>C2. Total Taxes Paid (TDS / Advance Tax)</span>
                          <span className="font-bold text-green-600">{selectedDocData.taxPaid}</span>
                        </div>
                        <div className={`flex justify-between items-center border-b border-gray-300 pb-2 px-2 mt-2 ${selectedDocData.balanceColor.includes('red') ? 'bg-red-50' : 'bg-green-50'}`}>
                          <span className="font-bold">{selectedDocData.balanceLabel}</span>
                          <span className={`font-bold text-lg ${selectedDocData.balanceColor}`}>{selectedDocData.balance}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12 text-center text-sm text-gray-500 border-t border-gray-300 pt-4 relative z-10">
                    This is a mock electronically drafted return generated by Auto-ITR Copilot. Not valid for actual submission.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ProtectedRoute>
  );
}
