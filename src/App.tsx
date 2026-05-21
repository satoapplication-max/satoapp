/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';

const INSPECTION_ITEMS = [
  // 運転者席
  { id: 'dt-1', category: '運転者席', label: 'エンジンのかかり具合、異音、低速、加速の状態', short: 'エンジン状態' },
  { id: 'dt-2', category: '運転者席', label: 'ブレーキ・ペダルの踏みしろ、効き具合', short: 'ブレーキ効き' },
  { id: 'dt-3', category: '運転者席', label: '駐車ブレーキ・レバーの引きしろ', short: '駐車ブレーキ' },
  { id: 'dt-4', category: '運転者席', label: '◎空気圧力計の上がり具合', short: '空気圧力計' },
  { id: 'dt-5', category: '運転者席', label: '◎ブレーキ・バルブの排気音', short: '排気音' },
  { id: 'dt-6', category: '運転者席', label: '方向指示器の点滅具合', short: '方向指示器' },
  { id: 'dt-7', category: '運転者席', label: 'ブレーキ・オイルのリバーザ・タンクの液量', short: 'ブレーキオイル液量' },
  { id: 'dt-8', category: '運転者席', label: '※ウインド・ウォッシャの液量、噴射状態', short: 'ウォッシャ' },
  { id: 'dt-9', category: '運転者席', label: '※ワイパーの拭き取り状態', short: 'ワイパー' },

  // 車両の周り
  { id: 'dt-10', category: '車両の周り', label: '※ラジエータの冷却水の量', short: '冷却水' },
  { id: 'dt-11', category: '車両の周り', label: '※ファン・ベルトの張り具合、損傷', short: 'ファンベルト' },
  { id: 'dt-12', category: '車両の周り', label: '※エンジン・オイルの液量、液漏れ', short: 'オイル状態' },
  { id: 'dt-13', category: '車両の周り', label: '※バッテリの液量', short: 'バッテリ液量' },
  { id: 'dt-14', category: '車両の周り', label: '前照灯、方向指示器、車幅灯、非常点灯 その他灯火の点滅・具合', short: '灯火類(外)' },
  { id: 'dt-15', category: '車両の周り', label: '灯火類のレンズ、反射器の汚れ、変色、損傷状況', short: 'レンズ類' },
  { id: 'dt-16', category: '車両の周り', label: 'タイヤの空気圧、異常摩耗、亀裂、損傷', short: 'タイヤ空気圧' },
  { id: 'dt-17', category: '車両の周り', label: '※タイヤの溝の深さ', short: 'タイヤ溝' },
  { id: 'dt-18', category: '車両の周り', label: '★ディスク・ホイール、ボルト、ナットの緩み', short: 'ホイール' },
  { id: 'dt-19', category: '車両の周り', label: '◎エア・タンク内の凝水', short: 'エアタンク凝水' },
  { id: 'dt-20', category: '車両の周り', label: '※ブレーキ・ドラムとライニングのすき間', short: 'ブレーキすき間' },
  { id: 'dt-21', category: '車両の周り', label: '番号灯、尾灯、制動灯、後退灯などの点灯点滅', short: '尾灯/番号灯等' },
  { id: 'dt-22', category: '車両の周り', label: '灯火類のレンズ、反射器の汚れ、損傷', short: 'レンズ損傷' },

  // その他
  { id: 'dt-23', category: 'その他', label: '座席（シートベルト）の装着状況', short: 'シートベルト' },
  { id: 'dt-24', category: 'その他', label: '工具、スペア・タイヤの固定状況', short: '工具/スペア固定' },
  { id: 'dt-25', category: 'その他', label: '非常信号用具、車検証、自賠責等、記録簿の車載状況', short: '書類/非常用具' },
  { id: 'dt-26', category: 'その他', label: 'SDカード（チャート紙）の装着状況', short: 'SDカード' },
];

function PrintableInspectionSheet({ record, vehicleInfo }: { record: any, vehicleInfo: any }) {
  return (
    <div className="bg-white p-6 max-w-4xl mx-auto border shadow-sm font-sans text-[10px] leading-tight print:p-0 print:border-0 print:shadow-none">
      <div className="border-2 border-black p-4">
        <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
          <div>
            <h1 className="text-xl font-bold">日常点検表</h1>
            <p className="text-[8px]">（令和8年5月）</p>
          </div>
          <div className="flex gap-4">
            <div className="border border-black px-4 py-1 flex flex-col items-center">
              <span className="text-[7px]">登録番号 又は 車番</span>
              <span className="font-bold text-sm tracking-widest">{vehicleInfo?.number || '---'}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-2 px-1">
          <div className="flex gap-4 items-center">
             <span className="font-bold">点検日: {record.date}</span>
             <span className="font-bold">車両: {vehicleInfo?.category || '---'}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold">点検者: {record.user}</span>
            <span className="font-bold ml-4">登録番号 又は 車番: {record.odometer}</span>
          </div>
        </div>

        <table className="w-full border-collapse border-2 border-black">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-black p-1 w-12 text-center">区分</th>
              <th className="border border-black p-1 text-left">点検内容・点検項目</th>
              <th className="border border-black p-1 w-20 text-center">点検結果</th>
            </tr>
          </thead>
          <tbody>
            {INSPECTION_ITEMS.map((item, idx) => {
              const prevItem = idx > 0 ? INSPECTION_ITEMS[idx - 1] : null;
              const nextItem = idx < INSPECTION_ITEMS.length - 1 ? INSPECTION_ITEMS[idx + 1] : null;
              const isNewCategory = !prevItem || prevItem.category !== item.category;
              
              // カテ数計算
              const categoryCount = INSPECTION_ITEMS.filter(i => i.category === item.category).length;
              
              return (
                <tr key={item.id} className="h-6">
                  {isNewCategory && (
                    <td 
                      className="border border-black p-1 text-center font-bold bg-gray-50/50 vertical-text" 
                      rowSpan={categoryCount}
                      style={{ writingMode: 'vertical-rl' }}
                    >
                      {item.category}
                    </td>
                  )}
                  <td className="border border-black p-1 pl-4 text-[9px]">
                    {item.label}
                  </td>
                  <td className="border border-black p-1 text-center text-lg font-bold">
                    {record.items[item.id] ? 'レ' : '×'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-4 grid grid-cols-3 border border-black h-20">
          <div className="border-r border-black p-1 relative">
            <span className="text-[7px]">前日における異常個所の処置状況の確認</span>
            <div className="absolute inset-x-0 bottom-1 text-center text-gray-300">確認印</div>
          </div>
          <div className="border-r border-black p-1 relative">
            <span className="text-[7px]">当日の不具合箇所の処置状況の確認</span>
            <div className="absolute inset-x-0 bottom-1 text-center text-gray-300">確認印</div>
          </div>
          <div className="p-1 relative">
            <span className="text-[7px]">整備管理者（又は補助者）確認印</span>
            <div className="absolute inset-x-0 bottom-1 text-center text-gray-300">確認印</div>
          </div>
        </div>

        <div className="mt-4 text-[7px] space-y-0.5 text-gray-600">
          <p>注1：点検の結果、点検良は「レ」印を、点検否は「×」印を記入する。</p>
          <p>注2：※印の点検は、走行距離、運行時の状態等から判断した適切な時期に行うことで足りる。</p>
          <p>注3：◎印の点検箇所はエア・ブレーキが装着されている場合に行う。</p>
          <p>注4：★印の点検は、車両総重量8トン以上または乗車定員30人以上の自動車に限る。</p>
          <div className="flex justify-end mt-2">
            <p className="text-[10px] font-bold">有限会社 佐藤運送</p>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t print:hidden flex flex-col items-center gap-4">
        <p className="text-gray-500 text-sm">※実際の用紙に近い形式でプレビューしています。</p>
        <button 
          onClick={() => window.print()}
          className="bg-cyan-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-cyan-700 active:scale-95 transition-all flex items-center gap-2"
        >
          <span>🖨️</span> この内容で印刷する
        </button>
      </div>
    </div>
  );
}

function AppManage({ notices, setNotices, schedules, setSchedules }: { notices: any[], setNotices: (n: any[]) => void, schedules: string[], setSchedules: (s: any[]) => void }) {
  const [activeSubSection, setActiveSubSection] = useState('お知らせ');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  // カレンダー用
  const [calendarDate, setCalendarDate] = useState('');
  const [calendarTitle, setCalendarTitle] = useState('');
  const [isAddingCalendar, setIsAddingCalendar] = useState(false);

  const handleSaveNotice = () => {
    if (!title.trim() || !body.trim()) {
      alert('タイトルと内容を入力してください');
      return;
    }

    if (isAdding) {
      setNotices([{ title, body }, ...notices]);
      setIsAdding(false);
    } else if (editingIndex !== null) {
      const updated = [...notices];
      updated[editingIndex] = { title, body };
      setNotices(updated);
      setEditingIndex(null);
    }
    setTitle('');
    setBody('');
  };

  const handleSaveCalendar = () => {
    if (!calendarDate || !calendarTitle.trim()) {
      alert('日付と予定内容を入力してください');
      return;
    }
    // 日付を整形 (YYYY-MM-DD から MM/DD 形式へ)
    const formattedDate = calendarDate.replace(/-/g, '/').slice(5); 
    const newEntry = `${formattedDate} ${calendarTitle}`;
    
    setSchedules([...schedules, newEntry]);
    setCalendarDate('');
    setCalendarTitle('');
    setIsAddingCalendar(false);
  };

  const deleteSchedule = (index: number) => {
    if (confirm('この予定を削除しますか？')) {
      setSchedules(schedules.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="bg-green-50 rounded-2xl p-3 ml-2 space-y-4 border border-green-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('お知らせ')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'お知らせ'
              ? 'bg-green-600 text-white'
              : 'bg-white text-green-700 border border-green-200'
          }`}
        >
          お知らせ
        </button>
        <button
          onClick={() => setActiveSubSection('カレンダー')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'カレンダー'
              ? 'bg-green-600 text-white'
              : 'bg-white text-green-700 border border-green-200'
          }`}
        >
          カレンダー
        </button>
      </div>

      {activeSubSection === 'お知らせ' && (
        <div className="bg-white border border-green-200 rounded-xl p-3 space-y-4 shadow-sm">
          {(isAdding || editingIndex !== null) ? (
            <div className="space-y-3 bg-green-50 p-3 rounded-xl border border-green-100 animate-in fade-in slide-in-from-top-2">
              <p className="font-bold text-green-800 text-xs">
                {isAdding ? '新規お知らせ作成' : 'お知らせを編集'}
              </p>
              <input
                type="text"
                placeholder="タイトル"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
              />
              <textarea
                placeholder="内容"
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveNotice}
                  className="flex-1 bg-green-600 text-white rounded-lg py-2 font-bold text-sm shadow-sm"
                >
                  保存
                </button>
                <button
                  onClick={() => {
                    setIsAdding(false);
                    setEditingIndex(null);
                  }}
                  className="flex-1 bg-white text-gray-500 border border-gray-200 rounded-lg py-2 font-bold text-sm"
                >
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => { setIsAdding(true); setEditingIndex(null); }}
              className="w-full bg-yellow-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all"
            >
              ＋ 新規お知らせを作成
            </button>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400">現在のお知らせ一覧</p>
            {notices.map((n, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-start gap-2">
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-xs text-gray-800 truncate">{n.title}</p>
                  <p className="text-[10px] text-gray-500 line-clamp-1">{n.body}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => { setEditingIndex(i); setIsAdding(false); setTitle(n.title); setBody(n.body); }}
                    className="p-1.5 bg-white text-green-600 border border-green-100 rounded-lg text-[10px] font-bold shadow-sm"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => { if (confirm('削除しますか？')) setNotices(notices.filter((_, idx) => idx !== i)); }}
                    className="p-1.5 bg-white text-red-500 border border-red-100 rounded-lg text-[10px] font-bold shadow-sm"
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubSection === 'カレンダー' && (
        <div className="bg-white border border-green-200 rounded-xl p-3 space-y-4">
          <div className="text-sm text-gray-600 bg-gray-50 rounded-xl p-2 font-bold text-xs text-center">
            月間予定を管理できます
          </div>

          {isAddingCalendar ? (
            <div className="space-y-3 bg-green-50 p-4 rounded-xl border border-green-100">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-green-700 ml-1">日付を選択</label>
                <input
                  type="date"
                  value={calendarDate}
                  onChange={(e) => setCalendarDate(e.target.value)}
                  className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400 bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-green-700 ml-1">予定の内容</label>
                <input
                  type="text"
                  placeholder="例: 安全講習"
                  value={calendarTitle}
                  onChange={(e) => setCalendarTitle(e.target.value)}
                  className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400 bg-white"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleSaveCalendar}
                  className="flex-1 bg-green-600 text-white rounded-lg py-3 font-bold text-sm shadow-sm active:scale-95 transition-all"
                >
                  登録する
                </button>
                <button
                  onClick={() => setIsAddingCalendar(false)}
                  className="flex-1 bg-white text-gray-500 border border-gray-200 rounded-lg py-3 font-bold text-sm active:scale-95 transition-all"
                >
                  キャンセル
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingCalendar(true)}
              className="w-full bg-yellow-500 text-white rounded-xl p-4 text-sm font-bold shadow-md hover:brightness-95 active:scale-95 transition-all"
            >
              ＋ 予定を追加
            </button>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">現在の予定一覧</p>
            {schedules.length === 0 ? (
              <p className="text-center text-xs text-gray-300 py-4 italic">予定はありません</p>
            ) : (
              schedules.map((s, i) => (
                <div key={i} className="p-3 bg-white rounded-xl border border-gray-100 flex justify-between items-center gap-3 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded text-[10px] whitespace-nowrap">
                      {s.split(' ')[0]}
                    </div>
                    <p className="text-xs text-gray-800 font-bold">{s.split(' ').slice(1).join(' ')}</p>
                  </div>
                  <button
                    onClick={() => deleteSchedule(i)}
                    className="p-1.5 bg-red-50 text-red-500 border border-red-100 rounded-lg text-[10px] font-bold hover:bg-red-100 transition-colors"
                  >
                    削除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function RequestManage({ 
  requests, 
  approvedRequests, 
  onApprove 
}: { 
  requests: any[], 
  approvedRequests: any[], 
  onApprove: (req: any) => void 
}) {
  const [activeSubSection, setActiveSubSection] = useState('申請一覧');

  return (
    <div className="bg-orange-50 rounded-2xl p-3 ml-2 space-y-4 border border-orange-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('申請一覧')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === '申請一覧'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-orange-700 border border-orange-200'
          }`}
        >
          申請一覧
        </button>
        <button
          onClick={() => setActiveSubSection('承諾')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === '承諾'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-orange-700 border border-orange-200'
          }`}
        >
          承諾済み
        </button>
      </div>

      {activeSubSection === '申請一覧' && (
        <div className="space-y-3">
          {requests.length === 0 ? (
            <div className="bg-white rounded-xl p-4 text-center text-gray-500 text-sm border">
              未処理の申請はありません
            </div>
          ) : (
            requests.map(req => (
              <div key={req.id} className="bg-white border border-orange-100 rounded-xl p-3 space-y-2 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">
                      {req.type}
                    </span>
                    <p className="font-bold text-gray-800 mt-1">{req.user}</p>
                  </div>
                  <span className="text-xs text-gray-400">{req.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">{req.detail}</p>
                  <button
                    onClick={() => onApprove(req)}
                    className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm active:scale-95 transition-transform"
                  >
                    承諾
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeSubSection === '承諾' && (
        <div className="space-y-3">
          {approvedRequests.map(req => (
            <div key={req.id} className="bg-white border border-orange-100 rounded-xl p-3 space-y-1 opacity-75">
              <div className="flex justify-between">
                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">
                  {req.type}
                </span>
                <span className="text-xs text-gray-400">{req.date}</span>
              </div>
              <p className="font-bold text-gray-800">{req.user}</p>
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">{req.detail}</p>
                <span className="text-xs text-green-600 font-bold">承諾済み</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EmployeeManage({ employees }: { employees: any[] }) {
  const categoryStructure: Record<string, string[]> = {
    'ハイエース': ['一班', '二班', '三班'],
    'トラック': ['2t', '4t', '大型'],
    '業務': ['管理職', '業務員']
  };

  const categories = Object.keys(categoryStructure);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [activeSubCategory, setActiveSubCategory] = useState(categoryStructure[categories[0]][0]);
  const [activeSubSection, setActiveSubSection] = useState('一覧');
  
  const filteredEmployees = employees.filter(emp => emp.category === activeCategory && emp.subCategory === activeSubCategory);

  return (
    <div className="bg-blue-50 rounded-2xl p-3 ml-2 space-y-4 border border-blue-200 overflow-hidden">
      {/* 車種カテゴリー選択 */}
      <div className="flex flex-wrap gap-1 mb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setActiveSubCategory(categoryStructure[cat][0]);
              setActiveSubSection('一覧');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-blue-600 border border-blue-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* サブカテゴリー選択 (一班/二班/2t/etc) */}
      <div className="flex flex-wrap gap-1 mb-2">
        {categoryStructure[activeCategory].map(subCat => (
          <button
            key={subCat}
            onClick={() => setActiveSubCategory(subCat)}
            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${
              activeSubCategory === subCat
                ? 'bg-blue-500 text-white shadow-sm'
                : 'bg-blue-100 text-blue-700 border border-blue-200'
            }`}
          >
            {subCat}
          </button>
        ))}
      </div>

      {/* サブセクション選択 (一覧/編集) */}
      <div className="flex gap-2 mb-2 bg-blue-100/50 p-1 rounded-xl">
        <button
          onClick={() => setActiveSubSection('一覧')}
          className={`flex-1 p-2 rounded-lg text-sm font-bold transition-colors ${
            activeSubSection === '一覧'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-blue-500'
          }`}
        >
          {activeSubCategory}一覧
        </button>
        <button
          onClick={() => setActiveSubSection('編集')}
          className={`flex-1 p-2 rounded-lg text-sm font-bold transition-colors ${
            activeSubSection === '編集'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-blue-500'
          }`}
        >
          登録・編集
        </button>
      </div>

      {activeSubSection === '一覧' && (
        <div className="bg-white border border-blue-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-50 text-blue-800 font-bold">
                <tr>
                  <th className="px-3 py-2 text-xs">社員番号</th>
                  <th className="px-3 py-2 text-xs">名前</th>
                  <th className="px-3 py-2 text-xs">車両</th>
                  <th className="px-3 py-2 text-center text-xs">PW</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-blue-50 transition-colors">
                      <td className="px-3 py-3 font-mono text-[10px]">{emp.id}</td>
                      <td className="px-3 py-3 font-bold text-xs">{emp.name}</td>
                      <td className="px-3 py-3">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-gray-100 text-gray-600 whitespace-nowrap">
                          {emp.vehicle}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <button 
                          onClick={() => alert(`${emp.name}さんのパスワードを「initial123」にリセットしました。`)}
                          className="bg-purple-100 text-purple-700 px-2 py-1 rounded-lg text-[9px] font-bold hover:bg-purple-200"
                        >
                          再発行
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-3 py-8 text-center text-gray-400 text-xs text-italic">
                      登録されている社員はいません
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubSection === '編集' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm space-y-3">
            <p className="font-bold text-blue-800 text-xs">【{activeCategory}】新規登録・編集</p>
            <div className="grid grid-cols-1 gap-2">
              <button className="w-full bg-yellow-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                新規社員登録
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="w-full bg-green-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                  編集
                </button>
                <button className="w-full bg-red-500 text-white rounded-xl p-3 text-sm font-bold shadow-sm hover:brightness-95 active:scale-95 transition-all">
                  削除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function VehicleManage({ employees, onRegister }: { employees: any[], onRegister: (v: any) => void }) {
  const [category, setCategory] = useState('ハイエース');
  const [number, setNumber] = useState('');
  const [employeeId, setEmployeeId] = useState('select');

  const handleRegister = () => {
    if (!number.trim()) {
      alert('ナンバーを入力してください');
      return;
    }
    onRegister({
      id: Date.now().toString(),
      category,
      number,
      assignedEmployeeId: employeeId === 'select' ? null : employeeId
    });
    setNumber('');
    setEmployeeId('select');
    alert('車両を登録しました');
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-4 ml-2 space-y-4 border border-gray-200">
      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4 border border-gray-100">
        <h3 className="font-bold text-lg text-gray-800">車両登録</h3>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">車種</label>
            <select 
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white focus:ring-2 focus:ring-gray-400 outline-none transition-all" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="ハイエース">ハイエース</option>
              <option value="トラック">トラック</option>
              <option value="業務">業務</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">ナンバー</label>
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="例: 京都 100 あ 1234"
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 focus:ring-2 focus:ring-gray-400 outline-none transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 ml-1">担当社員</label>
            <select 
              className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white focus:ring-2 focus:ring-gray-400 outline-none transition-all" 
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
            >
              <option value="select">担当社員を選択</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.id})</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={handleRegister}
          className="w-full bg-gray-800 text-white rounded-xl p-4 font-bold shadow-lg active:scale-95 transition-all mt-2"
        >
          登録する
        </button>
      </div>
    </div>
  );
}

function DispatchManage({ employees, onSend, instructions }: { employees: any[], onSend: (data: any) => void, instructions: any[] }) {
  const [date, setDate] = useState('');
  const [employeeId, setEmployeeId] = useState('select');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = () => {
    if (!date || employeeId === 'select' || !content.trim()) {
      alert('日付、社員、内容をすべて入力してください');
      return;
    }
    
    // 指示データを親コンポーネントに渡す
    onSend({
      id: Date.now().toString(),
      date,
      employeeId,
      content,
      image,
      createdAt: new Date().toISOString(),
      confirmed: false,
      confirmedAt: null
    });

    alert('配車指示を送信しました');
    //Reset
    setDate('');
    setEmployeeId('select');
    setContent('');
    setImage(null);
  };

  return (
    <div className="bg-cyan-50 rounded-2xl p-3 ml-2 space-y-4 border border-cyan-200">
      <div className="bg-white border border-cyan-200 rounded-xl p-4 space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-cyan-100 pb-2">
          <h3 className="font-bold text-cyan-800 text-sm">配車指示</h3>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="text-[10px] text-cyan-600 font-bold underline"
          >
            {showHistory ? '新規作成へ' : '送信履歴・確認状況'}
          </button>
        </div>
        
        {!showHistory ? (
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">日付選択</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">社員を選択</label>
              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              >
                <option value="select">社員を選択してください</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name} ({emp.id})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">内容記入</label>
              <textarea
                rows={4}
                placeholder="指示内容を入力してください"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-cyan-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-400 bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-cyan-700 ml-1">画像貼り付け</label>
              <div className="flex flex-col gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="text-[10px] text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100"
                />
                {image && (
                  <div className="relative w-full aspect-video bg-gray-100 rounded-lg overflow-hidden border border-cyan-100">
                    <img src={image} alt="Preview" className="w-full h-full object-contain" />
                    <button 
                      onClick={() => setImage(null)}
                      className="absolute top-1 right-1 bg-black/50 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleSend}
              className="w-full bg-cyan-600 text-white rounded-xl p-3 text-sm font-bold shadow-md active:scale-95 transition-all"
            >
              指示を送信する
            </button>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-gray-400 mb-2">送信済みの指示一覧</p>
            {instructions.length === 0 ? (
              <p className="text-center text-xs text-gray-300 py-4 italic">送信履歴はありません</p>
            ) : (
              instructions.map((inst) => {
                const emp = employees.find(e => String(e.id) === String(inst.employeeId));
                return (
                  <div key={inst.id} className="p-3 bg-cyan-50 rounded-xl border border-cyan-100 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-cyan-800">{emp?.name || '不明'} 宛</p>
                        <p className="text-[9px] text-gray-400">{inst.date.replace(/-/g, '/')}</p>
                      </div>
                      {inst.confirmed ? (
                        <div className="flex flex-col items-end">
                          <span className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded-full">確認済み</span>
                          <span className="text-[8px] text-gray-400 mt-0.5">{new Date(inst.confirmedAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      ) : (
                        <span className="bg-orange-100 text-orange-700 text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">未確認</span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-600 line-clamp-2 bg-white/50 p-1.5 rounded-lg border border-cyan-50">
                      {inst.content}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CalendarGrid({ schedules }: { schedules: string[] }) {
  const daysOfWeek = ['日', '月', '火', '水', '木', '金', '土'];
  
  // 2026年5月の設定 (Metadataの2026-05-13に基づく)
  // 2026年5月1日は金曜日
  const startDay = 5; // 0:日, 1:月, ..., 5:金
  const totalDays = 31;
  
  // 日付に対応する予定をマッピング
  const scheduleMap: Record<number, string[]> = {};
  schedules.forEach(s => {
    const match = s.match(/^(\d+)\/(\d+)\s+(.+)$/);
    if (match && match[1] === '5') {
      const day = parseInt(match[2]);
      if (!scheduleMap[day]) scheduleMap[day] = [];
      scheduleMap[day].push(match[3]);
    }
  });

  const blanks = Array.from({ length: startDay }, (_, i) => null);
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);
  const allDays = [...blanks, ...days];

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-2">
        {daysOfWeek.map(d => (
          <div key={d} className={`text-center text-[10px] font-bold ${d === '日' ? 'text-red-500' : d === '土' ? 'text-blue-500' : 'text-gray-400'}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {allDays.map((day, i) => (
          <div 
            key={i} 
            className={`aspect-square rounded-lg flex flex-col items-center justify-start p-1 border border-gray-50 bg-white relative ${day === null ? 'invisible' : ''}`}
          >
            {day !== null && (
              <>
                <span className={`text-[10px] font-bold ${i % 7 === 0 ? 'text-red-500' : i % 7 === 6 ? 'text-blue-500' : 'text-gray-700'}`}>
                  {day}
                </span>
                {scheduleMap[day] && (
                  <div className="w-full mt-auto flex justify-center gap-0.5">
                    {scheduleMap[day].map((_, idx) => (
                      <div key={idx} className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" title={scheduleMap[day][idx]} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      
      {/* 選択された日の詳細や、一覧を下に表示する形が望ましいが「軽いUI」なのでドットのみ */}
      <div className="mt-4 space-y-2">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">予定の詳細</p>
        {schedules.map((s, i) => (
          <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-2 border border-gray-100">
            <div className="bg-white text-blue-600 font-bold px-2 py-0.5 rounded text-[10px] shadow-sm border border-blue-50">
              {s.split(' ')[0]}
            </div>
            <p className="text-[11px] text-gray-700 font-medium">{s.split(' ').slice(1).join(' ')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupplyManage() {
  const [activeSubSection, setActiveSubSection] = useState('ラップ');
  const [stock, setStock] = useState(24);
  const [history, setHistory] = useState([
    { date: '2024/05/10', amount: 12, type: '入庫' },
    { date: '2024/05/08', amount: 24, type: '入庫' },
  ]);
  const [inputAmount, setInputAmount] = useState('');
  const [isRestocking, setIsRestocking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleRestock = () => {
    const amount = parseInt(inputAmount);
    if (isNaN(amount) || amount <= 0) return;

    setStock(prev => prev + amount);
    setHistory(prev => [
      { date: new Date().toLocaleDateString('ja-JP'), amount, type: '入庫' },
      ...prev
    ]);
    setInputAmount('');
    setIsRestocking(false);
    alert(`${amount}本を入庫登録しました。`);
  };

  return (
    <div className="bg-purple-50 rounded-2xl p-3 ml-2 space-y-4 border border-purple-200">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setActiveSubSection('ラップ')}
          className={`flex-1 p-2 rounded-xl text-sm font-bold transition-colors ${
            activeSubSection === 'ラップ'
              ? 'bg-purple-600 text-white'
              : 'bg-white text-purple-700 border border-purple-200'
          }`}
        >
          ラップ
        </button>
      </div>

      {activeSubSection === 'ラップ' && (
        <div className="bg-white border border-purple-200 rounded-xl p-3 space-y-4 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="font-bold text-purple-800">ラップ在庫・管理</p>
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="text-[10px] text-purple-600 font-bold underline"
            >
              {showHistory ? '管理に戻る' : '履歴を表示'}
            </button>
          </div>

          {!showHistory ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                 <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 flex flex-col items-center">
                    <span className="text-xs text-purple-600 font-bold mb-1">現在の在庫</span>
                    <span className="text-2xl font-bold text-purple-800">{stock} <small className="text-xs">本</small></span>
                 </div>
                 <div className="bg-orange-50 p-3 rounded-xl border border-orange-100 flex flex-col items-center">
                    <span className="text-xs text-orange-600 font-bold mb-1">今週の使用数</span>
                    <span className="text-2xl font-bold text-orange-800">12 <small className="text-xs">本</small></span>
                 </div>
              </div>

              {isRestocking ? (
                <div className="bg-purple-50 p-3 rounded-xl border border-purple-200 space-y-3">
                  <p className="text-xs font-bold text-purple-800">入庫数を入力</p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={inputAmount}
                      onChange={(e) => setInputAmount(e.target.value)}
                      placeholder="数量"
                      className="flex-1 border border-purple-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-purple-400"
                    />
                    <button
                      onClick={handleRestock}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-bold"
                    >
                      確定
                    </button>
                  </div>
                  <button 
                    onClick={() => setIsRestocking(false)}
                    className="w-full text-xs text-gray-500 font-bold"
                  >
                    キャンセル
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <button 
                    onClick={() => setIsRestocking(true)}
                    className="w-full bg-purple-600 text-white rounded-xl p-3 text-sm font-bold hover:brightness-95 active:scale-95 transition-all"
                  >
                    入庫登録
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              <p className="text-[10px] font-bold text-gray-400">最新10件の履歴</p>
              {history.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-xs border-b border-gray-50 py-2 last:border-0">
                  <span className="text-gray-500">{item.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-bold">{item.type}</span>
                    <span className="font-bold text-gray-700">+{item.amount}本</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}


// 【重要】
// ・JSX崩れを起こさない
// ・閉じタグを整理
// ・管理画面を独立構造にする
// ・プレビュー可能状態を維持

export default function App() {
  const [activeMenu, setActiveMenu] = useState('ホーム');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [isFirstLogin, setIsFirstLogin] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [userRole, setUserRole] = useState('employee');
  const [showEmployeeRegister, setShowEmployeeRegister] = useState(false);
  const [showDispatchRegister, setShowDispatchRegister] = useState(false);
  const [showVehicleRegister, setShowVehicleRegister] = useState(false);
  const [showSupplyRegister, setShowSupplyRegister] = useState(false);
  const [showInspectionManage, setShowInspectionManage] = useState(false);
  const [adminInspectionSearch, setAdminInspectionSearch] = useState('');
  const [activeAdminSection, setActiveAdminSection] = useState('');
  const [adminViewMode, setAdminViewMode] = useState('pc');
  const [managementMode, setManagementMode] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<{name: string, id: string} | null>(null);

  const [dispatchInstructions, setDispatchInstructions] = useState<any[]>([]);

  const [vehicles, setVehicles] = useState([
    { id: '1', category: 'ハイエース', number: '京都 100 あ 1234', assignedEmployeeId: '10001' },
    { id: '2', category: 'トラック', number: '京都 800 か 5678', assignedEmployeeId: '30001' },
    { id: '3', category: 'トラック', number: '京都 100 い 9012', assignedEmployeeId: '30002' },
    { id: '4', category: 'トラック', number: '京都 100 う 3456', assignedEmployeeId: '30003' },
  ]);

  const [employees, setEmployees] = useState([
    { id: '10001', name: '山田 太郎', vehicle: 'ハイエース - 京都 100 あ 1234', category: 'ハイエース', subCategory: '一班' },
    { id: '30001', name: '佐藤 花子', vehicle: 'トラック - 京都 800 か 5678', category: 'トラック', subCategory: '2t' },
    { id: '30002', name: '鈴木 一郎', vehicle: 'トラック - 京都 100 い 9012', category: 'トラック', subCategory: '4t' },
    { id: '30003', name: '田中 次郎', vehicle: 'トラック - 京都 100 う 3456', category: 'トラック', subCategory: '大型' },
    { id: '50001', name: '業務員 A', vehicle: '業務 - 現場', category: '業務', subCategory: '業務員' },
    { id: '90001', name: '管理者 A', vehicle: '業務 - デスク', category: '業務', subCategory: '管理職' },
  ]);

  const [allRequests, setAllRequests] = useState([
    { id: 1, type: 'ラップ持ち出し', user: '山田太郎', detail: '5本', status: '待機中', date: '2024/05/11' },
    { id: 2, type: '有給休暇', user: '佐藤花子', detail: '5/20', status: '待機中', date: '2024/05/10' },
    { id: 3, type: 'ラップ持ち出し', user: '鈴木一郎', detail: '3本', status: '承諾済み', date: '2024/05/09' },
  ]);

  const [showRequestForm, setShowRequestForm] = useState<{ type: string } | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmpId, setRegEmpId] = useState('');
  const [regCategory, setRegCategory] = useState('ハイエース');
  const [regSubCategory, setRegSubCategory] = useState('一班');
  
  const categoryStructure: Record<string, string[]> = {
    'ハイエース': ['一班', '二班', '三班'],
    'トラック': ['2t', '4t', '大型'],
    '業務': ['管理職', '業務員']
  };
  const [requestDetail, setRequestDetail] = useState('');

  const submitRequest = () => {
    if (!requestDetail.trim()) return;
    const newReq = {
      id: Date.now(),
      type: showRequestForm?.type || '一般申請',
      user: employeeId || 'ゲストユーザー',
      detail: requestDetail,
      status: '待機中',
      date: new Date().toLocaleDateString('ja-JP'),
    };
    setAllRequests([newReq, ...allRequests]);
    setShowRequestForm(null);
    setRequestDetail('');
    alert('申請を送信しました。管理者の承認をお待ちください。');
  };

  const submitRegistrationRequest = () => {
    if (!regName.trim() || !regEmpId.trim()) {
      alert('情報を入力してください');
      return;
    }
    const newReq = {
      id: Date.now(),
      type: '入社申請',
      user: regName,
      detail: `社員番号希望: ${regEmpId} / 希望車種: ${regCategory} (${regSubCategory})`,
      status: '待機中',
      date: new Date().toLocaleDateString('ja-JP'),
      metadata: { name: regName, empId: regEmpId, category: regCategory, subCategory: regSubCategory }
    };
    setAllRequests([newReq, ...allRequests]);
    setShowRegistrationForm(false);
    setRegName('');
    setRegEmpId('');
    alert('社員登録の申請を送信しました。管理者の承認後にログイン可能になります。');
  };

  const handleApprove = (req: any) => {
    if (req.type === '入社申請') {
      const vehicle = prompt('配属する車両を入力してください', `${req.metadata.category} - 未割り当て`);
      if (vehicle === null) return;
      
      const newEmployee = {
        id: req.metadata.empId,
        name: req.metadata.name,
        vehicle: vehicle,
        category: req.metadata.category,
        subCategory: req.metadata.subCategory
      };
      setEmployees([...employees, newEmployee]);
      alert(`${req.metadata.name}さんを承認し、社員一覧に追加しました。`);
    }

    setAllRequests(allRequests.map(r => 
      r.id === req.id ? { ...r, status: '承諾済み' } : r
    ));
  };

  const pendingRequests = allRequests.filter(r => r.status === '待機中');
  const approvedRequests = allRequests.filter(r => r.status === '承諾済み');

  const isPcAdminView =
    userRole === 'admin' &&
    isLoggedIn &&
    adminViewMode === 'pc';

  const isHiace = currentUser?.id?.startsWith('1');
  const isStaff = currentUser?.id?.startsWith('5');

  const menuItems = (() => {
    let baseMenu = isHiace ? [
      { icon: '🏠', label: 'ホーム' },
      { icon: '🕒', label: '勤怠' },
      { icon: '📅', label: '土曜' },
      { icon: '📝', label: '各種申請' },
      { icon: '🗺️', label: 'マップ' },
    ] : [
      { icon: '🏠', label: 'ホーム' },
      { icon: '💬', label: 'チャット' },
      { icon: '📝', label: '各種申請' },
      { icon: '🔍', label: '点検' },
      { icon: '🗺️', label: 'マップ' },
    ];

    if (isStaff) {
      baseMenu = baseMenu.filter(item => item.label !== '点検');
    }

    if (userRole === 'admin') {
      return [...baseMenu, { icon: '⚙️', label: '管理' }];
    }
    return baseMenu;
  })();

  const [inspectionRecords, setInspectionRecords] = useState<any[]>([]);
  const [showInspectionHistory, setShowInspectionHistory] = useState(false);
  const [inspectionDraft, setInspectionDraft] = useState<Record<string, boolean>>({});
  const [inspectionOdometer, setInspectionOdometer] = useState('');
  const [inspectionDate, setInspectionDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewingInspection, setViewingInspection] = useState<any | null>(null);

  const [notices, setNotices] = useState([
    {
      title: '安全運転について',
      body: '本日も安全運転をお願いします。',
    },
    {
      title: '車両点検',
      body: '金曜日に車両点検があります。',
    },
  ]);

  const [schedules, setSchedules] = useState([
    '5/15 安全講習',
    '5/20 車両点検',
    '5/25 ミーティング',
  ]);

  const [messages, setMessages] = useState([
    {
      user: '管理者',
      text: '本日も安全運転でお願いします。',
      own: false,
    },
  ]);

  return (
    <>
      <Analytics />
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div
        className={`bg-white shadow-2xl overflow-hidden border border-gray-200 flex flex-col transition-all duration-300 ${
          isPcAdminView
            ? 'w-full max-w-7xl h-[95vh] rounded-3xl md:flex-row'
            : 'w-full max-w-sm h-[780px] rounded-3xl'
        }`}
      >
        {!isLoggedIn ? (
          <div className="flex flex-col h-full">
            <div className="bg-blue-600 text-white p-8 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-white mb-4 overflow-hidden flex items-center justify-center">
                <img src="/logo.png" alt="Sato Group Logo" className="w-full h-full object-contain" />
              </div>

              <h1 className="text-2xl font-bold">佐藤グループアプリ</h1>
              <p className="text-sm opacity-80 mt-1">
                Sato Group App
              </p>
            </div>

            <div className="flex-1 flex items-center justify-center p-6 bg-white">
              <div className="w-full space-y-5">
                <input
                  type="text"
                  maxLength={5}
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="社員番号 5桁 (例: 10001)"
                  className="w-full border border-gray-200 rounded-2xl p-4"
                />
                <div className="flex flex-wrap gap-2 px-2">
                  <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">1: ハイエース</span>
                  <span className="text-[9px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-bold">3: トラック</span>
                  <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-bold">5: 業務員</span>
                  <span className="text-[9px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded font-bold">9: 管理職</span>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="パスワード"
                    className="w-full border border-gray-200 rounded-2xl p-4 pr-16"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-blue-600"
                  >
                    {showPassword ? '非表示' : '表示'}
                  </button>
                </div>

                <button
                  onClick={() => {
                    const user = employees.find(e => String(e.id) === employeeId);
                    
                    // 9で始まる番号を管理者とする
                    const isAdminId = employeeId.startsWith('9');

                    if (isAdminId) {
                      setUserRole('admin');
                      setIsLoggedIn(true);
                      if (user) setCurrentUser({ name: user.name, id: String(user.id) });
                      else setCurrentUser({ name: '管理者', id: employeeId });
                    } else if (user) {
                      setUserRole('employee');
                      setIsLoggedIn(true);
                      setCurrentUser({ name: user.name, id: String(user.id) });
                    } else {
                      alert('社員番号が見つかりません。新規登録（申請）を行ってください。');
                      return;
                    }

                    if (password === 'initial123') {
                      setIsFirstLogin(true);
                    }
                  }}
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:brightness-95 active:scale-95 transition-all shadow-lg shadow-blue-100"
                >
                  ログイン
                </button>

                <div className="pt-4 border-t border-gray-100 flex flex-col items-center">
                  <p className="text-xs text-gray-400 mb-3">社員未登録の方はこちら</p>
                  <button 
                    onClick={() => setShowRegistrationForm(true)}
                    className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-2xl font-bold hover:bg-blue-50 active:scale-95 transition-all"
                  >
                    新規登録（申請）
                  </button>
                </div>
              </div>
            </div>

            {showRegistrationForm && (
              <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl w-full max-w-sm p-6 space-y-4 animate-in zoom-in-95">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">新規社員登録申請</h2>
                    <button onClick={() => setShowRegistrationForm(false)}>✕</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">お名前</label>
                      <input 
                        type="text" 
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1" 
                        placeholder="山田 太郎"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">希望社員番号（5桁）</label>
                      <div className="text-[9px] font-bold text-blue-600 mb-1 ml-1">
                        {regCategory === 'ハイエース' && '※1から始めてください (例: 10002)'}
                        {regCategory === 'トラック' && '※3から始めてください (例: 30005)'}
                        {regCategory === '業務' && regSubCategory === '業務員' && '※5から始めてください (例: 50002)'}
                        {regCategory === '業務' && regSubCategory === '管理職' && '※9から始めてください (例: 90006)'}
                      </div>
                      <input 
                        type="text" 
                        maxLength={5}
                        value={regEmpId}
                        onChange={(e) => setRegEmpId(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1" 
                        placeholder={
                          regCategory === 'ハイエース' ? '10002' : 
                          regCategory === 'トラック' ? '30005' : 
                          regSubCategory === '管理職' ? '90006' : '50002'
                        }
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">担当車種</label>
                      <select 
                        value={regCategory}
                        onChange={(e) => {
                          setRegCategory(e.target.value);
                          setRegSubCategory(categoryStructure[e.target.value][0]);
                        }}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white"
                      >
                        <option value="ハイエース">ハイエース</option>
                        <option value="トラック">トラック</option>
                        <option value="業務">業務</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase">班・区分</label>
                      <select 
                        value={regSubCategory}
                        onChange={(e) => setRegSubCategory(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3 mt-1 bg-white"
                      >
                        {categoryStructure[regCategory].map(sc => (
                          <option key={sc} value={sc}>{sc}</option>
                        ))}
                      </select>
                    </div>
                    <button 
                      onClick={submitRegistrationRequest}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100"
                    >
                      申請を送信する
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {isPcAdminView && (
              <div className="hidden md:flex w-72 bg-blue-700 text-white flex-col p-6 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <h2 className="text-2xl font-bold">管理者画面</h2>
                </div>

                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveMenu(item.label)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-4 ${
                      item.label === activeMenu
                        ? 'bg-white text-blue-700 font-bold'
                        : 'hover:bg-blue-600'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="mt-auto bg-white text-blue-700 rounded-2xl py-3 font-bold"
                >
                  ログアウト
                </button>
              </div>
            )}

            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-blue-600 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold leading-tight">佐藤グループアプリ</h1>
                    {currentUser && (
                      <p className="text-[10px] font-bold text-blue-100 mt-0.5">
                        ログイン中: <span className="text-white text-xs">{currentUser.name}</span> 様
                      </p>
                    )}
                  </div>
                </div>

                {!isPcAdminView && (
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="bg-white text-blue-600 px-4 py-2 rounded-xl text-sm font-bold"
                  >
                    ログアウト
                  </button>
                )}
              </div>

              {isFirstLogin ? (
                <div className="flex-1 flex items-center justify-center p-6 bg-gray-50">
                  <div className="bg-white rounded-3xl shadow p-6 w-full max-w-md space-y-4">
                    <h2 className="text-2xl font-bold">初回パスワード変更</h2>

                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="新しいパスワード"
                      className="w-full border border-gray-200 rounded-2xl p-4"
                    />

                    <button
                      onClick={() => {
                        setPassword(newPassword);
                        setIsFirstLogin(false);
                      }}
                      className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold"
                    >
                      パスワード変更
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {activeMenu === 'ホーム' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {/* 配車指示通知 (社員向け) */}
                      {userRole === 'employee' && currentUser && (
                        dispatchInstructions
                          .filter(d => String(d.employeeId) === String(currentUser.id))
                          .filter(d => !d.confirmed) // 未確認のみ表示（または確認後もしばらく表示）
                          .map(dispatch => (
                          <div key={dispatch.id} className="bg-cyan-600 text-white rounded-2xl shadow-lg p-5 space-y-3 animate-in slide-in-from-top-4 duration-500">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">🚛</span>
                                <h3 className="font-bold text-lg">あなたへの配車指示</h3>
                              </div>
                              <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded-full">
                                {dispatch.date.replace(/-/g, '/')}
                              </span>
                            </div>
                            <div className="bg-white/10 rounded-xl p-3 text-sm leading-relaxed border border-white/10">
                              {dispatch.content}
                            </div>
                            {dispatch.image && (
                              <button 
                                onClick={() => {
                                  // シンプルな画像拡大デモ用
                                  alert("画像を拡大表示します（デモ）");
                                }}
                                className="w-full h-32 bg-white/20 rounded-xl overflow-hidden border border-white/20 relative group"
                              >
                                <img src={dispatch.image} alt="指示画像" className="w-full h-full object-cover group-active:scale-105 transition-transform" />
                                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <span className="text-xs font-bold">タップで拡大</span>
                                </div>
                              </button>
                            )}
                            <button 
                              onClick={() => {
                                setDispatchInstructions(dispatchInstructions.map(d => 
                                  d.id === dispatch.id ? { ...d, confirmed: true, confirmedAt: new Date().toISOString() } : d
                                ));
                                alert("指示を確認しました。安全運転でお願いします！");
                              }}
                              className="w-full bg-white text-cyan-700 py-3 rounded-xl font-bold text-sm shadow-sm active:scale-95 transition-all"
                            >
                              確認しました
                            </button>
                          </div>
                        ))
                      )}

                      <div className="bg-white rounded-2xl shadow p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg">お知らせ</h3>

                          {userRole === 'admin' && (
                            <button
                              onClick={() => setActiveMenu('管理')}
                              className="text-blue-600 font-bold text-sm"
                            >
                              管理画面へ
                            </button>
                          )}
                        </div>

                        <div className="space-y-3">
                          {notices.map((notice, index) => (
                            <div
                              key={index}
                              className="border-l-4 border-blue-500 bg-blue-50 rounded-xl p-3"
                            >
                              <p className="font-bold">{notice.title}</p>
                              <p className="text-sm text-gray-600">
                                {notice.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl shadow p-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg">2026年 5月</h3>
                          <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-full uppercase tracking-widest">Calendar</span>
                        </div>

                        <CalendarGrid schedules={schedules} />
                      </div>
                    </div>
                  )}

                  {activeMenu === '管理' && userRole === 'admin' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {viewingInspection ? (
                        <div className="space-y-4">
                          <button 
                            onClick={() => setViewingInspection(null)}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm"
                          >
                            ← 戻る
                          </button>
                          <PrintableInspectionSheet 
                            record={viewingInspection} 
                            vehicleInfo={vehicles.find(v => v.assignedEmployeeId === viewingInspection.userId) || { category: '不明', number: '不明' }} 
                          />
                        </div>
                      ) : (
                        <div className="bg-white rounded-2xl shadow p-5">
                        <div className="flex justify-between items-center mb-5">
                          <h2 className="text-xl font-bold">管理メニュー</h2>

                          <div className="flex gap-2">
                            <button
                              onClick={() => setAdminViewMode('mobile')}
                              className={`px-3 py-2 rounded-xl text-sm font-bold ${adminViewMode === 'mobile' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                            >
                              モバイル
                            </button>

                            <button
                              onClick={() => setAdminViewMode('pc')}
                              className={`px-3 py-2 rounded-xl text-sm font-bold ${adminViewMode === 'pc' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                            >
                              PC
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <button
                            onClick={() => {
                              setActiveAdminSection(activeAdminSection === 'アプリ' ? '' : 'アプリ');
                              setManagementMode(managementMode === 'アプリ' ? '' : 'アプリ');
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                            }}
                            className="w-full bg-green-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            アプリ
                          </button>

                          {managementMode === 'アプリ' && (
                            <AppManage
                              notices={notices}
                              setNotices={setNotices}
                              schedules={schedules}
                              setSchedules={setSchedules}
                            />
                          )}

                          {/* 申請ボタンは各種申請メニューへ移行 */}

                          <button
                            onClick={() => {
                              setActiveAdminSection(activeAdminSection === '配車' ? '' : '配車');
                              setManagementMode(managementMode === '配車' ? '' : '配車');
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                            }}
                            className="w-full bg-cyan-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            配車
                          </button>

                          {managementMode === '配車' && (
                            <DispatchManage 
                              employees={employees} 
                              instructions={dispatchInstructions}
                              onSend={(newDispatch) => {
                                setDispatchInstructions([newDispatch, ...dispatchInstructions]);
                              }}
                            />
                          )}

                          <button
                            onClick={() => {
                              const nextState = !showEmployeeRegister;
                              setShowEmployeeRegister(nextState);
                              setShowVehicleRegister(false);
                              setShowSupplyRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '社員' : '');
                            }}
                            className="w-full bg-blue-600 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            社員
                          </button>

                          {showEmployeeRegister && <EmployeeManage employees={employees} />}

                          <button
                            onClick={() => {
                              const nextState = !showVehicleRegister;
                              setShowVehicleRegister(nextState);
                              setShowEmployeeRegister(false);
                              setShowSupplyRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '車両' : '');
                            }}
                            className="w-full bg-gray-700 text-white rounded-2xl p-4 font-bold text-left"
                          >
                            車両
                          </button>

                          {showVehicleRegister && (
                            <VehicleManage 
                              employees={employees} 
                              onRegister={(newVehicle) => {
                                setVehicles([...vehicles, newVehicle]);
                                // もし社員が選択されていれば、社員側のデータも更新する（デモ用ロジック）
                                if (newVehicle.assignedEmployeeId) {
                                  setEmployees(employees.map(emp => 
                                    String(emp.id) === String(newVehicle.assignedEmployeeId)
                                      ? { ...emp, vehicle: `${newVehicle.category} - ${newVehicle.number}` }
                                      : emp
                                  ));
                                }
                              }}
                            />
                          )}

                          <button
                            onClick={() => {
                              const nextState = !showSupplyRegister;
                              setShowSupplyRegister(nextState);
                              setShowEmployeeRegister(false);
                              setShowVehicleRegister(false);
                              setManagementMode('');
                              setActiveAdminSection(nextState ? '備品' : '');
                             }}
                             className="w-full bg-purple-600 text-white rounded-2xl p-4 font-bold text-left"
                           >
                             備品
                           </button>

                          {showSupplyRegister && <SupplyManage />}

                          {/* 点検記録ボタンはメインメニューの点検へ移行 */}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                  {activeMenu === '各種申請' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {showRequestForm ? (
                        <div className="bg-white rounded-2xl shadow p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">{showRequestForm.type}の申請</h2>
                            <button onClick={() => setShowRequestForm(null)} className="text-gray-400">✕</button>
                          </div>
                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400">詳細情報</label>
                            {showRequestForm.type === 'ラップ持ち出し' ? (
                              <div className="space-y-4">
                                <p className="text-center text-sm font-bold text-blue-600">使用本数を選択してください</p>
                                <div className="flex gap-4 justify-center py-2">
                                  {['1', '2', '3'].map((num) => (
                                    <button
                                      key={num}
                                      onClick={() => setRequestDetail(num)}
                                      className={`w-16 h-16 rounded-full text-2xl font-bold transition-all shadow-md ${
                                        requestDetail === num
                                          ? 'bg-blue-600 text-white scale-110'
                                          : 'bg-white text-blue-600 border-2 border-blue-100 hover:bg-blue-50'
                                      }`}
                                    >
                                      {num}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <textarea
                                value={requestDetail}
                                onChange={(e) => setRequestDetail(e.target.value)}
                                placeholder="理由や期間を入力"
                                rows={4}
                                className="w-full border border-gray-200 rounded-2xl p-4 text-sm"
                              />
                            )}
                            <button
                              onClick={submitRequest}
                              className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold shadow-lg shadow-blue-200"
                            >
                              申請を送信
                            </button>
                            <button
                              onClick={() => setShowRequestForm(null)}
                              className="w-full text-gray-500 font-bold py-2 text-sm"
                            >
                              戻る
                            </button>
                          </div>
                        </div>
                      ) : userRole === 'admin' ? (
                        <div className="space-y-4">
                          <div className="bg-white rounded-2xl shadow p-5 border-2 border-orange-200">
                            <h2 className="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
                              <span>🍊</span> 申請管理（管理者用）
                            </h2>
                            <RequestManage 
                              requests={pendingRequests} 
                              approvedRequests={approvedRequests}
                              onApprove={handleApprove}
                            />
                          </div>
                          
                          <div className="bg-white rounded-2xl shadow p-5">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">新規申請の作成</h2>
                            <button 
                              onClick={() => {
                                setShowRequestForm({ type: '有給休暇' });
                                setRequestDetail('');
                              }}
                              className="w-full bg-green-600 text-white rounded-2xl p-5 text-left shadow hover:brightness-95 active:scale-95 transition-all flex items-center justify-between"
                            >
                              <div className="flex flex-col">
                                <span className="font-bold text-lg">有給休暇を申請</span>
                                <span className="text-xs opacity-80">管理者自身の有給を申請します</span>
                              </div>
                              <span className="text-2xl">🗓️</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white rounded-2xl shadow p-5 space-y-4">
                          <h2 className="text-xl font-bold text-gray-800">各種申請</h2>

                          <button 
                            onClick={() => {
                              setShowRequestForm({ type: isHiace ? '車両管理' : 'ラップ持ち出し' });
                              setRequestDetail('');
                            }}
                            className="w-full bg-blue-600 text-white rounded-2xl p-5 text-left shadow hover:brightness-95 active:scale-95 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-lg">
                                  {isHiace ? (
                                    <>
                                      車両管理
                                      <span className="text-xs font-normal inline-block ml-1 opacity-90">（ライトが切れたなど）</span>
                                    </>
                                  ) : 'ラップ持ち出し'}
                                </p>
                              </div>
                              <span className="text-2xl">{isHiace ? '🔧' : '📦'}</span>
                            </div>
                          </button>

                          <button 
                            onClick={() => {
                              setShowRequestForm({ type: '有給休暇' });
                              setRequestDetail('');
                            }}
                            className="w-full bg-green-600 text-white rounded-2xl p-5 text-left shadow hover:brightness-95 active:scale-95 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-lg">有給休暇</p>
                              </div>
                              <span className="text-2xl">🗓️</span>
                            </div>
                          </button>

                          <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs font-bold text-gray-400 mb-2">自分の申請状況</p>
                            <div className="space-y-2">
                              {allRequests.filter(r => r.user === employeeId).slice(0, 3).map(req => (
                                <div key={req.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                                  <div>
                                    <p className="text-xs font-bold">{req.type}</p>
                                    <p className="text-[10px] text-gray-400">{req.date}</p>
                                  </div>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    req.status === '待機中' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                                  }`}>
                                    {req.status}
                                  </span>
                                </div>
                              ))}
                              {allRequests.filter(r => r.user === employeeId).length === 0 && (
                                <p className="text-xs text-gray-400 italic">申請履歴はありません</p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeMenu === '点検' && (
                    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 space-y-4">
                      {viewingInspection ? (
                        <div className="space-y-4">
                          <button 
                            onClick={() => setViewingInspection(null)}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold text-sm"
                          >
                            ← 戻る
                          </button>
                          <PrintableInspectionSheet 
                            record={viewingInspection} 
                            vehicleInfo={vehicles.find(v => v.assignedEmployeeId === (userRole === 'admin' ? viewingInspection.userId : employeeId)) || { category: '不明', number: '不明' }} 
                          />
                        </div>
                      ) : userRole === 'admin' ? (
                        <div className="bg-white rounded-2xl shadow p-5 border-2 border-cyan-100">
                          <div className="flex justify-between items-center mb-5 border-b border-cyan-100 pb-3">
                            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                              <span>📘</span> 点検記録管理
                            </h2>
                            <div className="relative">
                              <input 
                                type="text" 
                                placeholder="名前・車番で検索..."
                                value={adminInspectionSearch}
                                onChange={(e) => setAdminInspectionSearch(e.target.value)}
                                className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-400 w-48"
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            {inspectionRecords.filter(r => 
                              r.user.includes(adminInspectionSearch) || 
                              String(r.odometer).includes(adminInspectionSearch)
                            ).length === 0 ? (
                              <p className="text-center text-gray-400 py-8 italic text-sm font-bold bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">記録はありません</p>
                            ) : (
                              inspectionRecords
                                .filter(r => r.user.includes(adminInspectionSearch) || String(r.odometer).includes(adminInspectionSearch))
                                .map(record => {
                                  const vehicle = employees.find(e => e.name === record.user)?.vehicle || '不明';
                                  
                                  const catStats = [...new Set(INSPECTION_ITEMS.map(item => item.category))].map(cat => {
                                    const catItems = INSPECTION_ITEMS.filter(i => i.category === cat);
                                    const isOk = catItems.every(i => record.items[i.id] !== false);
                                    return { name: cat, isOk };
                                  });

                                  const hasAnyError = catStats.some(s => !s.isOk);

                                  return (
                                    <div key={record.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all border-l-4 border-l-cyan-500">
                                      <div className="p-4 flex justify-between items-start border-b border-gray-50 bg-gray-50/30">
                                        <div>
                                          <div className="flex items-center gap-2">
                                            <span className="font-bold text-gray-800 text-lg">{record.user}</span>
                                            <span className="text-[10px] text-gray-400 bg-white px-2 py-0.5 rounded-full border border-gray-100">{record.date}</span>
                                            {hasAnyError && (
                                              <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse shadow-sm shadow-red-100">要確認!</span>
                                            )}
                                          </div>
                                          <p className="text-xs text-gray-500 mt-1 font-medium italic">車番: {record.odometer} | {vehicle}</p>
                                        </div>
                                        <button 
                                          onClick={() => setViewingInspection(record)}
                                          className="bg-cyan-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg shadow-cyan-100 hover:bg-cyan-700 active:scale-95 transition-all"
                                        >
                                          詳細・印刷
                                        </button>
                                      </div>
                                      
                                      <div className="p-3 flex gap-2 overflow-x-auto">
                                        {catStats.map(cat => (
                                          <div 
                                            key={cat.name}
                                            className={`flex-1 min-w-[80px] p-2 rounded-xl border text-center space-y-1 transition-colors ${
                                              cat.isOk ? 'bg-green-50/50 border-green-100' : 'bg-red-50 border-red-200'
                                            }`}
                                          >
                                            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter truncate">{cat.name}</p>
                                            <p className={`text-sm font-black ${cat.isOk ? 'text-green-600' : 'text-red-600'}`}>
                                              {cat.isOk ? '✓ 良' : '⚠ 否'}
                                            </p>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })
                            )}
                          </div>
                        </div>
                      ) : showInspectionHistory ? (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">点検履歴</h2>
                            <button 
                              onClick={() => setShowInspectionHistory(false)}
                              className="text-blue-600 font-bold"
                            >
                              点検入力へ
                            </button>
                          </div>
                          
                          <div className="space-y-3">
                            {inspectionRecords.length === 0 ? (
                              <p className="text-center text-gray-400 py-8 italic">履歴はありません</p>
                            ) : (
                              inspectionRecords.map(record => (
                                <button 
                                  key={record.id}
                                  onClick={() => setViewingInspection(record)}
                                  className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center hover:bg-gray-50 transition-colors"
                                >
                                  <div className="text-left">
                                    <p className="font-bold text-gray-800">{record.date}</p>
                                    <p className="text-xs text-gray-500">車番: {record.odometer}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold">内容を表示</span>
                                    <span className="text-gray-400">〉</span>
                                  </div>
                                </button>
                              ))
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white rounded-2xl shadow p-5 space-y-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h2 className="text-xl font-bold text-gray-800">運行前点検</h2>
                              <p className="text-xs text-gray-400 mt-1">車両を安全に運行するため、各項目を確認してください</p>
                            </div>
                            <button 
                              onClick={() => setShowInspectionHistory(true)}
                              className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl text-xs font-bold"
                            >
                              履歴
                            </button>
                          </div>

                          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-3">
                            <div className="flex justify-between items-center text-sm">
                              <span className="font-bold text-blue-800">点検日</span>
                              <input 
                                type="date" 
                                value={inspectionDate}
                                onChange={(e) => setInspectionDate(e.target.value)}
                                className="bg-white border border-blue-200 rounded-lg px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-400" 
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-bold text-blue-700 uppercase ml-1">登録番号 又は 車番</label>
                              <input 
                                type="text" 
                                value={inspectionOdometer}
                                onChange={(e) => setInspectionOdometer(e.target.value)}
                                className="w-full bg-white border border-blue-200 rounded-xl px-4 py-3 text-lg font-bold outline-none focus:ring-2 focus:ring-blue-400" 
                                placeholder="例: 43-10"
                              />
                            </div>
                          </div>

                          <div className="space-y-4">
                            {INSPECTION_ITEMS.map((item, idx) => {
                              const prevItem = idx > 0 ? INSPECTION_ITEMS[idx - 1] : null;
                              const isNewCategory = !prevItem || prevItem.category !== item.category;

                              return (
                                <div key={item.id} className="space-y-2">
                                  {isNewCategory && (
                                    <p className="text-xs font-bold text-gray-400 bg-gray-50 p-2 rounded-lg border-l-4 border-blue-500">
                                      {item.category}
                                    </p>
                                  )}
                                  <label className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                                      {item.label}
                                    </span>
                                    <div className="relative">
                                      <input 
                                        type="checkbox" 
                                        className="sr-only peer"
                                        checked={inspectionDraft[item.id] || false}
                                        onChange={(e) => setInspectionDraft({ ...inspectionDraft, [item.id]: e.target.checked })}
                                      />
                                      <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                    </div>
                                  </label>
                                </div>
                              );
                            })}
                          </div>

                          <div className="pt-4 border-t border-gray-100">
                            <button 
                              onClick={() => {
                                if (!inspectionOdometer) {
                                  alert('登録番号 又は 車番を入力してください');
                                  return;
                                }
                                
                                const newRecord = {
                                  id: Date.now(),
                                  date: new Date(inspectionDate).toLocaleDateString('ja-JP'),
                                  user: currentUser?.name || '不明',
                                  userId: currentUser?.id,
                                  items: inspectionDraft,
                                  odometer: inspectionOdometer,
                                };
                                setInspectionRecords([newRecord, ...inspectionRecords]);
                                setInspectionDraft({});
                                setInspectionOdometer('');
                                alert('点検記録を送信しました。履歴から確認・印刷が可能です。');
                                setShowInspectionHistory(true);
                              }}
                              className="w-full bg-blue-600 text-white rounded-2xl py-5 font-bold text-lg shadow-lg hover:brightness-95 active:scale-95 transition-all"
                            >
                              点検完了・送信
                            </button>
                            <p className="text-[10px] text-center text-gray-400 mt-4 leading-relaxed">
                              ※すべての項目の確認を推奨します。<br />
                              送信した記録は管理者にも共有されます。
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeMenu === '勤怠' && (
                    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
                       <div className="text-center space-y-2">
                          <p className="text-4xl">🕒</p>
                          <p className="font-bold text-gray-700">勤怠記録</p>
                          <p className="text-gray-400 italic">準備中</p>
                       </div>
                    </div>
                  )}

                  {activeMenu === '土曜' && (
                    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
                       <div className="text-center space-y-2">
                          <p className="text-4xl">📅</p>
                          <p className="font-bold text-gray-700">土曜稼働</p>
                          <p className="text-gray-400 italic">準備中</p>
                       </div>
                    </div>
                  )}

                  {activeMenu === 'マップ' && (
                    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
                       <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-gray-200 shadow-sm text-center space-y-4">
                          <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto">
                            <span className="text-3xl">🗺️</span>
                          </div>
                          <div className="space-y-2">
                            <h3 className="font-bold text-xl text-gray-800">車両位置・動態管理</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                              現在、Google Maps連携機能を準備中です。<br/>
                              車両の現在地や走行ルートをリアルタイムで確認できるようになります。
                            </p>
                          </div>
                          <div className="pt-4">
                            <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-400 text-xs font-bold rounded-full uppercase tracking-widest">Under Development</span>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeMenu === 'チャット' && (
                    <div className="flex-1 flex flex-col bg-gray-100">
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((message, index) => (
                          <div
                            key={index}
                            className={`flex ${message.own ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                                message.own
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-gray-800'
                              }`}
                            >
                              <p className="text-xs opacity-70 mb-1">
                                {message.user}
                              </p>
                              <p>{message.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-white border-t p-3 flex gap-2">
                        <input
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="メッセージ入力"
                          className="flex-1 border border-gray-200 rounded-2xl px-4 py-3"
                        />

                        <button
                          onClick={() => {
                            if (!chatMessage.trim()) return;

                            setMessages([
                              ...messages,
                              {
                                user: '山田太郎',
                                text: chatMessage,
                                own: true,
                              },
                            ]);

                            setChatMessage('');
                          }}
                          className="bg-blue-600 text-white px-5 rounded-2xl font-bold"
                        >
                          送信
                        </button>
                      </div>
                    </div>
                  )}

                  {!isPcAdminView && (
                <div className={`border-t bg-white grid p-2 ${menuItems.length > 5 ? 'grid-cols-6' : 'grid-cols-5'}`}>
                  {menuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveMenu(item.label)}
                      className={`flex flex-col items-center justify-center rounded-2xl py-2 text-[10px] ${
                        item.label === activeMenu
                          ? 'bg-blue-100 text-blue-700 font-bold'
                          : 'text-gray-400'
                      }`}
                    >
                      <div className="text-lg mb-0.5">{item.icon}</div>
                      <span className="truncate w-full text-center">{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
    </>
  );
}
