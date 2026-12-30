export const projects=[
{id:'dg',name:'Điện gió hướng Tây',short:'Điện gió',plan:77,real:78,value:86.5,status:'Đúng tiến độ'},
{id:'sl',name:'San lấp mặt bằng & hạ tầng đường nội bộ KCN',short:'San lấp KCN',plan:68,real:62,value:52.3,status:'Cảnh báo chậm nhẹ'},
{id:'lx',name:'Mở rộng tuyến đường liên xã',short:'Đường liên xã',plan:89,real:91,value:31.8,status:'Đúng tiến độ'},
{id:'vl',name:'Khai thác & vận chuyển đá, cát, sỏi',short:'Vật liệu',value:18.4,status:'Vận hành liên tục',trips:46}];
export const pname=id=>projects.find(p=>p.id===id)?.name;
export const costs=[{name:'Vật tư',value:46},{name:'Nhiên liệu & máy móc',value:24},{name:'Nhân công',value:18},{name:'Vận tải',value:12}];
export const alerts=[
{id:1,level:'Cao',title:'Lệch định mức dầu diesel ở máy xúc PC200-03',detail:'Tiêu hao 19,8 lít/giờ, định mức 16 lít/giờ (+24%)'},
{id:2,level:'Vừa',title:'Trễ báo cáo ngày tại mũi thi công số 2',detail:'Dự án San lấp KCN, quá hạn 17:30 hôm qua'},
{id:3,level:'Vừa',title:'Sắp đến hạn thanh toán đợt 3',detail:'Hợp đồng 12/2026/HĐTC, hạn 08/01/2027'}];
export const samples={
ok:{so:'PC-3012-047',xe:'73C-045.18',loai:'Đá 1x2',kl:28.4,prev:28.0,unit:'tấn',gia:215000,da:'lx'},
bad:{so:'PC-3012-048',xe:'73C-062.77',loai:'Cát xây dựng',kl:31.36,prev:28.0,unit:'tấn',gia:180000,da:'sl'}};
export const history=[
{so:'PC-3012-045',xe:'73C-033.90',loai:'Sỏi',kl:26.1,prev:26,unit:'tấn',gia:190000,da:'vl',ngay:'30/12'},
{so:'PC-3012-046',xe:'73C-051.22',loai:'Dầu diesel',kl:800,prev:790,unit:'lít',gia:20500,da:'dg',ngay:'30/12'},
{so:'PC-2912-039',xe:'73C-045.18',loai:'Đá 1x2',kl:30.9,prev:28,unit:'tấn',gia:215000,da:'lx',ngay:'29/12'}];
export const quick=[
['dg','Báo cáo 30/12 anh ơi. Đã đổ xong bê tông móng trụ T07. Nhân lực 24 công nhân, 2 máy xúc, 1 cẩu 80 tấn. Dùng 320 m3 bê tông, 18 tấn thép. Chiều mưa to nên đường lên trụ T08 lầy, xe chở thép bị kẹt 2 tiếng. Đề nghị rải thêm đá cấp phối đoạn lên T08 trước 02/01.'],
['sl','Mũi 2 KCN: hoàn thành san lấp 1.200 m3 lô B. Có 15 người, 3 xe lu, 6 xe ben. Đổ 900 m3 đất, 120 lít dầu. Máy xúc PC200-03 hỏng phớt thủy lực, chậm 4 tiếng. Cần điều thêm 1 máy xúc trong sáng mai.']];
export const logs=[{id:1,da:'lx',time:'29/12 17:10',r:{'Hạng mục hoàn thành':['Thảm xong 350 m mặt đường đoạn Km2'],'Nhân lực & Thiết bị':['18 công nhân, 1 máy rải, 2 lu'],'Vật tư sử dụng':['210 tấn bê tông nhựa'],'Vấn đề phát sinh':['Không ghi nhận'],'Đề xuất hành động':['Kẻ vạch sau 48 giờ']}}];
export const faqs=[
{k:['phạt','chậm'],q:'Điều khoản phạt chậm tiến độ dự án Điện gió là bao nhiêu?',a:'Phạt 0,05% giá trị phần việc chậm cho mỗi ngày, tổng mức phạt không quá 8% giá trị phần hợp đồng bị vi phạm. Sự kiện bất khả kháng được xác nhận thì không tính phạt.',s:'Hợp đồng số 12/2026/HĐTC - Điều 8.2'},
{k:['năng lực','gói thầu','hạ tầng'],q:'Liệt kê hồ sơ năng lực cần chuẩn bị cho gói thầu hạ tầng',a:'1) Đăng ký doanh nghiệp và chứng chỉ năng lực xây dựng. 2) Báo cáo tài chính 3 năm gần nhất. 3) Hợp đồng tương tự kèm biên bản nghiệm thu. 4) Danh sách nhân sự chủ chốt, chứng chỉ. 5) Danh mục máy móc, đăng kiểm. 6) Bảo đảm dự thầu.',s:'Checklist hồ sơ thầu nội bộ - Mục 2'},
{k:['bảo lãnh','hạn'],q:'Kiểm tra hạn bảo lãnh hợp đồng sắp hết hạn',a:'Bảo lãnh thực hiện hợp đồng dự án San lấp KCN (2,6 tỷ đồng) hết hạn ngày 15/01/2027, còn 16 ngày. Nên đề nghị ngân hàng gia hạn trước 05/01/2027.',s:'Sổ theo dõi bảo lãnh - Dòng 4; Hợp đồng số 07/2026/HĐTC - Điều 6.1'},
{k:['bê tông','tiêu chuẩn','nghiệm thu'],q:'Nghiệm thu bê tông móng trụ cần lưu ý gì?',a:'Kiểm tra cốt thép và cốp pha trước khi đổ, lấy mẫu thử cường độ tại hiện trường, lập nhật ký đổ và đối chiếu kết quả nén R7, R28 với thiết kế.',s:'TCVN 4453:1995 và chỉ dẫn kỹ thuật dự án (cần đối chiếu bản gốc)'}];
export const roadmap=[
['Tháng 1','Ngày 1-30','Số hóa báo cáo Zalo & chuẩn hóa dữ liệu vật tư',['Khảo sát quy trình công trường, kế toán','Mẫu báo cáo ngày và danh mục vật tư thống nhất','Thí điểm AI tổng hợp nhật ký tại 1 dự án'],'Đo được: tỷ lệ báo cáo nộp đúng hạn'],
['Tháng 2','Ngày 31-60','Thử nghiệm OCR phiếu cân & AI tra cứu hợp đồng',['Đối chiếu OCR song song với nhập tay','Nạp hồ sơ, hợp đồng vào kho tra cứu có trích dẫn','Chốt ngưỡng cảnh báo cùng kế toán'],'Đo được: tỷ lệ đọc đúng phiếu cân'],
['Tháng 3','Ngày 61-90','Hoàn thiện Dashboard điều hành & phân quyền',['Kết nối số liệu tiến độ, chi phí, cảnh báo','Phân quyền theo vai trò, nhật ký truy cập','Đào tạo người dùng, bàn giao tài liệu'],'Đo được: thời gian lập báo cáo cho Giám đốc']];
export const sites=[
{id:'dg',x:110,y:330,level:'ok',boss:'Nguyễn Văn Hải',crew:24,gear:3,cam:true},
{id:'sl',x:330,y:215,level:'warn',boss:'Trần Quốc Bảo',crew:15,gear:10,cam:true},
{id:'lx',x:420,y:300,level:'ok',boss:'Lê Minh Tuấn',crew:18,gear:4,cam:true},
{id:'vl',x:215,y:120,level:'bad',boss:'Phạm Đức Long',crew:31,gear:17}];
export const approvalsSeed=[
{id:'a1',title:'Phiếu cân đá PC-3012-044 lệch 12%',detail:'Xe 73C-058.31, dự án Đường liên xã'},
{id:'a2',title:'Đề xuất điều động 2 xe ben sang mũi số 3',detail:'Chỉ huy trưởng San lấp KCN đề nghị'},
{id:'a3',title:'Tạm ứng dầu diesel khẩn cấp',detail:'1.500 lít cho mỏ vật liệu'}];
