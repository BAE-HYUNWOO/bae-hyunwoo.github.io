'use strict';
const $=id=>document.getElementById(id);
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
function link(text,url){const n=el('a',text);n.href=url;return n;}
const labels={en:['Language proficiency','Programming & ML','Research methods','Tools','Research interests'],zh:['语言能力','编程与机器学习','研究方法','研究工具','研究方向'],ko:['어학 역량','프로그래밍 및 머신러닝','연구 방법','연구 도구','연구 분야']};
const coursework = {
 en: {
  title: 'Selected Coursework',
  groups: [
   ['AI & Machine Learning', 'Machine Learning · Computer Vision and Deep Learning · Text Mining · Information Representation and Knowledge Graphs'],
   ['Computer & Data Science', 'Data Structures and Algorithms · Database Systems · Information Storage and Retrieval · Data Analytics with Python'],
   ['Mathematics & Statistics', 'Advanced Mathematics (B) · Linear Algebra · Probability Theory and Statistics · Econometrics for Information Management']
  ]
 },
 zh: {
  title: '主要修读课程',
  groups: [
   ['人工智能与机器学习', '机器学习 · 视觉计算与深度学习 · 文本挖掘技术 · 信息表示与知识图谱'],
   ['计算机与数据科学', '数据结构与算法 · 数据库系统 · 信息存储与检索 · Python数据分析'],
   ['数学与统计学', '高等数学（B） · 线性代数 · 概率统计 · 应用量化分析']
  ]
 },
 ko: {
  title: '주요 이수 과목',
  groups: [
   ['AI 및 머신러닝', '머신러닝 · 컴퓨터 비전 및 딥러닝 · 텍스트 마이닝 · 정보 표현 및 지식 그래프'],
   ['컴퓨터 및 데이터과학', '자료구조 및 알고리즘 · 데이터베이스 시스템 · 정보 저장 및 검색 · Python 데이터 분석'],
   ['수학 및 통계학', '고등수학(B) · 선형대수 · 확률 및 통계 · 응용 계량분석']
  ]
 }
};

const collaborators = {
 en: [
  'Prof. Yi Bu (Peking University)',
  'Prof. Jiqun Liu (University of Wisconsin–Milwaukee)',
  'Experimental Design · Model Implementation · Evaluation · Manuscript Preparation'
 ],
 zh: [
  '步一教授（北京大学）',
  '刘济群教授（威斯康星大学密尔沃基分校）',
  '实验设计 · 模型实现 · 评测分析 · 论文撰写'
 ],
 ko: [
  '步一 교수 (북경대학교)',
  '刘济群 교수 (위스콘신대학교 밀워키)',
  '실험 설계 · 모델 구현 · 평가 분석 · 논문 작성'
 ]
};

const researchTopics = {
 en: [
  'Identifying the preservation bottleneck in answerability-guided activation steering.',
  'Difficulty-aware loop allocation for latent reasoning under a fixed computational budget.'
 ],
 zh: [
  '揭示可回答性引导的激活干预中，错误修复与正确回答保留之间的瓶颈。',
  '在固定计算预算下，根据推理步骤的难度自适应分配循环次数。'
 ],
 ko: [
  '응답 가능성 기반 활성화 스티어링에서 오류 수정과 기존 정답 보존 사이의 병목을 규명합니다.',
  '고정 연산 예산에서 추론 단계의 난도에 따라 반복 연산을 배분하는 방법을 연구합니다.'
 ]
};

const researchMethods = {
 en: [
  'Activation Probing · Activation Steering · OOD Generalization · Repair–Harm Analysis',
  'Looped Language Models · Latent Reasoning · Adaptive Computation · Step-wise Supervision'
 ],
 zh: [
  '激活探测 · 激活干预 · 域外泛化 · 修复与损害分析',
  '循环语言模型 · 潜在推理 · 自适应计算 · 分步监督'
 ],
 ko: [
  '활성화 프로빙 · 활성화 스티어링 · OOD 일반화 · 오류 수정 및 손상 분석',
  '순환 언어 모델 · 잠재 추론 · 적응형 연산 · 단계별 지도학습'
 ]
};
function render(lang){const d=window.PROFILE[lang],l=labels[lang];document.documentElement.lang=lang==='zh'?'zh-CN':lang;document.title=d.name+' | Research';document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));$('nav').replaceChildren(...[[1,'research'],[5,'skills'],[4,'education'],[3,'experience']].map(([i,id])=>link(i===4?coursework[lang].title:d.sections[i],'#'+id)));const main=$('main');main.replaceChildren();function section(id,title,parent=main){const s=el('section');s.id=id;if(title)s.append(el('h2',title));parent.append(s);return s;}
const top=section('profile',null);top.className='top';const bio=el('div',null,'bio');bio.append(el('h1',d.name),el('p', ['Hyunwoo Bae','裴贤优','배현우'].filter(n=>n!==d.name).join(' · '),'native'),el('p',d.affiliation,'affiliation'),el('p',d.edu,'muted'),link('GitHub ↗','https://github.com/BAE-HYUNWOO'));top.append(bio);const langs=el('div',null,'language-panel');langs.append(el('h2',l[0]));d.scores.slice(0,3).forEach(([name,score],i)=>{const row=el('div',null,'score');const info=el('div',null,'language-info');info.append(el('span',['한국어','中文','English'][i],'language-name'),el('small',i===0?'':name.split(' · ').slice(1).join(' · ')));row.append(info,el('strong',score));langs.append(row)});top.append(langs);
const research=section('research',d.sections[1]);research.append(el('p',d.interests,'interests'));const projects=el('div',null,'grid research-grid');d.projects.forEach((p,i)=>{const a=el('article',null,'project');const head=el('div',null,'project-head');head.append(el('h3',p[0]),el('span',p[1],'status'));a.append(head,el('p',researchTopics[lang][i],'project-topic'),el('p',p[2],'project-summary'),el('p',researchMethods[lang][i],'project-methods'));if(p[3])a.append(link(d.code+' ↗',p[3]));projects.append(a)});research.append(projects);
const bottom=el('div',null,'grid bottom');main.append(bottom);const left=el('div');bottom.append(left);const edu=section('education',coursework[lang].title,left);coursework[lang].groups.forEach(([name,items])=>{const a=el('div',null,'entry');const list=el('ul',null,'course-list');items.split(' · ').forEach(t=>list.append(el('li',t)));a.append(el('h3',name),list);edu.append(a)});const right=el('div');bottom.append(right);const exp=section('experience',d.sections[3],right);d.exp.forEach((e,i)=>{const a=el('article',null,'entry');a.append(el('h3',e[0]));if(i===0){collaborators[lang].forEach((t,j)=>a.append(el('p',t,j===2?'muted':null)))}else{a.append(el('p',e[1]))}exp.append(a)});const skills=section('skills',d.sections[5],bottom);bottom.prepend(skills);const skillGrid=el('div',null,'skill-grid');skills.append(skillGrid);[[l[1],['Python','PyTorch','Hugging Face Transformers','LoRA']],[l[2],['Activation Probing','Activation Steering','LLM Evaluation','Statistical Analysis','Data Analysis']],[l[3],['Git','Jupyter']]].forEach(([name,items])=>{const a=el('div',null,'entry');a.append(el('h3',name),el('p',items.join(' · ')));skillGrid.append(a)});try{localStorage.setItem('portfolio-lang',lang)}catch(e){}}
let lang='en';try{const v=localStorage.getItem('portfolio-lang');if(window.PROFILE[v])lang=v}catch(e){}document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.lang)));try { render(lang); } catch (error) { console.error(error); $('main').textContent = 'Unable to load profile. Please refresh the page.'; }


/* Portfolio V7 interactions */

(function () {
    const professorLinks = [
        {
            names: ['Yi Bu', 'Bu Yi', '\u6b65\u4e00'],
            url: 'https://im.pku.edu.cn/szll/syry/zzjspx/50122im348935.htm'
        },
        {
            names: ['Jiqun Liu', '\u5218\u6d4e\u7fa4', '\u5289\u6fdf\u7fa4'],
            url: 'https://jiqunl.github.io/me/'
        }
    ];

    function enhance() {
        const experience = document.querySelector('#experience');

        if (experience) {
            experience.querySelectorAll('p').forEach(p => {
                if (p.querySelector('a')) return;

                const original = p.textContent;

                for (const professor of professorLinks) {
                    const name = professor.names.find(n => original.includes(n));

                    if (!name) continue;

                    const index = original.indexOf(name);
                    const a = document.createElement('a');

                    a.href = professor.url;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.className = 'professor-link';
                    a.textContent = name;

                    p.replaceChildren(
                        document.createTextNode(original.slice(0, index)),
                        a,
                        document.createTextNode(original.slice(index + name.length))
                    );

                    break;
                }
            });
        }

        document.querySelectorAll('.project').forEach(card => {
            if (card.dataset.v7 === 'true') return;

            card.dataset.v7 = 'true';

            const status = card.querySelector('.status');

            if (status) {
                status.classList.add('research-status');
            }
        });
    }

    enhance();

    const main = document.querySelector('main');

    if (main) {
        new MutationObserver(enhance).observe(main, {
            childList: true,
            subtree: true
        });
    }
})();
