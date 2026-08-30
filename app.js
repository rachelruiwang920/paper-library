const STORAGE_KEY = "paper-library.v1";

const fallbackPapers = [
  {
    id: "nerf-2020",
    title: "NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis",
    authors: "Ben Mildenhall, Pratul P. Srinivasan, Matthew Tancik, Jonathan T. Barron, Ravi Ramamoorthi, Ren Ng",
    venue: "ECCV 2020",
    venueLevel: "CCF-B",
    category: "神经网络3D视觉建模方法",
    authorIntro:
      "Ben Mildenhall，UC Berkeley 博士生（论文发表时），研究方向为计算机视觉与图像处理，是 NeRF 与 LLFF 的共同第一作者之一。",
    link: "https://arxiv.org/abs/2003.08934",
    tags: ["3D 场景表示", "新视角合成", "神经渲染", "隐式神经表示", "可微体渲染"],
    problem:
      "仅凭一组稀疏 RGB 图像与相机位姿，如何高质量合成复杂真实场景的新视角。现有离散体素/网格表示受分辨率和存储限制，神经隐式表示又只能处理简单场景，且不少方法需要 3D 真值或额外掩码。",
    contribution:
      "提出 NeRF：用 MLP 参数化连续 5D 神经辐射场（位置 + 方向 → 密度 + 颜色），配合可微体渲染、位置编码与分层采样，实现仅从 2D 图像出发的照片级新视角渲染。",
    method:
      "沿光线分层采样 5D 坐标 → MLP 预测体密度和视角相关颜色 → 经典体渲染 / alpha 合成得到像素；用 sin/cos 位置编码增强高频拟合能力；coarse + fine 双网络分层采样提高效率；以渲染图与真实图的 L2 损失端到端优化。",
    evidence:
      "在 Diffuse Synthetic、Realistic Synthetic、Real Forward-Facing 三组数据上，PSNR / SSIM / LPIPS 全面超过 SRN、Neural Volumes 和 LLFF；消融实验验证位置编码、视角依赖、分层采样均显著有效；单场景权重约 5MB，较 LLFF 的 15GB+ 表示压缩约 3000 倍。",
    limitations:
      "每个场景需要独立训练 1-2 天；依赖已知/估计的相机位姿；渲染一帧约 30 秒；无法跨场景泛化；网络黑箱，缺少可解释性。",
    followup:
      "用多场景预训练或泛化网络缩短训练时间；结合显式几何或高效采样实现实时渲染；扩展到动态场景、无位姿/稀疏视角设定，或引入可编辑、可解释的中间表示。",
    backward:
      "DeepVoxels (Sitzmann et al., CVPR 2019)\nScene Representation Networks (NeurIPS 2019)\nLocal Light Field Fusion (SIGGRAPH 2019)\nNeural Volumes (SIGGRAPH 2019)\nRahaman et al. 的频谱偏差分析 (ICML 2018)",
    forward:
      "NeRF++\nMip-NeRF\nInstant-NGP\nD-NeRF\nNerfies\nPlenOctrees\nNeRF in the Wild\niNeRF",
    figures: [
      { src: "assets/nerf/fig1.png", caption: "Fig. 1 · Input Images → Optimize NeRF → Render New Views" },
      { src: "assets/nerf/fig2.png", caption: "Fig. 2 · 5D 神经辐射场表示与可微体渲染流程" },
      { src: "assets/nerf/fig4.png", caption: "Fig. 4 · 视角依赖与位置编码的消融对比" },
      { src: "assets/nerf/fig5.png", caption: "Fig. 5 · 合成场景新视角渲染质量对比" },
      { src: "assets/nerf/fig6.png", caption: "Fig. 6 · 真实场景渲染对比 LLFF / SRN" }
    ]
  },
  {
    id: "alphafold-2021",
    title: "Highly accurate protein structure prediction with AlphaFold",
    authors:
      "John Jumper, Richard Evans, Alexander Pritzel, Tim Green, Michael Figurnov, Olaf Ronneberger, Kathryn Tunyasuvunakool, Russ Bates, Augustin Žídek, Anna Potapenko, Alex Bridgland, Clemens Meyer, Simon A. A. Kohl, Andrew J. Ballard, Andrew Cowie, Bernardino Romera-Paredes, Stanislav Nikolov, Rishub Jain, Jonas Adler, Trevor Back, Stig Petersen, David Reiman, Ellen Clancy, Michal Zielinski, Martin Steinegger, Michalina Pacholska, Tamas Berghammer, Sebastian Bodenstein, David Silver, Oriol Vinyals, Andrew W. Senior, Koray Kavukcuoglu, Pushmeet Kohli, Demis Hassabis",
    venue: "Nature 596, 583–589 (2021)",
    venueLevel: "JCR Q1",
    category: "AI医学交叉",
    authorIntro:
      "John Jumper，DeepMind 资深研究员，蛋白质结构预测专家，AlphaFold 主要作者，2024 年诺贝尔化学奖得主之一。",
    link: "https://doi.org/10.1038/s41586-021-03819-2",
    tags: ["蛋白质结构预测", "深度学习", "Evoformer", "MSA", "等变注意力", "CASP14"],
    problem:
      "从氨基酸序列直接预测蛋白质三维结构（蛋白质折叠问题）已提出超过 50 年；实验解析耗时且成本高，结构覆盖率远低于已知序列。此前方法在缺少同源结构模板时，精度远低于实验水平。",
    contribution:
      "提出完全重新设计的 AlphaFold：一种端到端深度学习模型，将 MSA 与残基配对特征联合建模，首次做到在多数情况下达到接近实验的原子级精度，并在 CASP14 大幅超越其他方法。",
    method:
      "输入序列 + MSA + 模板 → Evoformer（48 个 block）交替更新 MSA 表示与 pair 表示（外积、三角形更新、轴向注意力）→ 结构模块用等变注意力 IPA 和残基刚体框架直接预测 3D 坐标 → FAPE 损失 + 辅助损失；配合 masked MSA 训练目标、自蒸馏和 recycling 迭代精化。",
    evidence:
      "CASP14 中位骨架精度 0.96 Å r.m.s.d.95（次优方法 2.8 Å），全原子精度 1.5 Å vs 3.5 Å；可正确预测 2180 残基的无同源结构蛋白；在近期 PDB 链上中位骨架精度 1.46 Å，pLDDT 与真实 lDDT-Cα 高度相关；消融实验验证各组件均显著贡献。",
    limitations:
      "MSA 深度低于约 30 条序列时精度明显下降；对主要由复合物中异源链接触决定形状的桥接结构域较弱；单体链模型不能直接推广到完整异源复合物；训练与推理计算资源需求较高。",
    followup:
      "扩展到完整异源复合物（AlphaFold-Multimer）；构建大规模蛋白组结构数据库；结合蛋白质语言模型快速推理（ESMFold / ColabFold）；用于分子置换与冷冻电镜解析；推动逆向蛋白质设计和生成模型（RFdiffusion 等）。",
    backward:
      "CASP 历届盲测评估（CASP13 / CASP14）\ntrRosetta 等进化耦合与距离图方法\nTransformer / axial attention（NLP 与视觉）\nnoisy student 自蒸馏训练\n蛋白质语言模型与 MSA 深度学习方法",
    forward:
      "AlphaFold-Multimer\nAlphaFold Protein Structure Database\nESMFold / ESM-2\nColabFold\nRoseTTAFold\nRFdiffusion\n蛋白质从头设计与药物发现应用",
    figures: [
      { src: "assets/alphafold/fig1.png", caption: "Fig. 1 · AlphaFold 在 CASP14 的精度与整体架构" },
      { src: "assets/alphafold/fig3.png", caption: "Fig. 3 · Evoformer 与结构模块架构细节（IPA / FAPE）" },
      { src: "assets/alphafold/fig4.png", caption: "Fig. 4 · 消融实验与网络中间结构轨迹" },
      { src: "assets/alphafold/fig5.png", caption: "Fig. 5 · MSA 深度与跨链接触对精度的影响" }
    ]
  }
];

const mapSteps = [
  { key: "problem", en: "Problem", zh: "研究问题" },
  { key: "contribution", en: "Contribution", zh: "核心贡献" },
  { key: "method", en: "Method", zh: "方法与关键设计" },
  { key: "evidence", en: "Evidence", zh: "实验证据" },
  { key: "limitations", en: "Limitations", zh: "局限" },
  { key: "followup", en: "Follow-up idea", zh: "后续想法" }
];

const categories = [
  "AI",
  "AI医学交叉",
  "AI算法研究",
  "神经网络3D视觉建模方法",
  "机器学习",
  "智能体隐私保护",
  "区块链",
  "信息安全",
  "网络通信"
];

const icons = {
  pencil:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  trash:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  external:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  empty:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
};

const state = {
  papers: [],
  activeId: null,
  activeCategory: "all",
  query: "",
  editingId: null,
  figureDrafts: [],
  importFile: null
};

const els = {
  searchInput: document.getElementById("searchInput"),
  importButton: document.getElementById("importButton"),
  addButton: document.getElementById("addButton"),
  paperList: document.getElementById("paperList"),
  paperCount: document.getElementById("paperCount"),
  categoryList: document.getElementById("categoryList"),
  detail: document.getElementById("detail"),
  modal: document.getElementById("modal"),
  modalTitle: document.getElementById("modalTitle"),
  modalNote: document.getElementById("modalNote"),
  closeModal: document.getElementById("closeModal"),
  cancelButton: document.getElementById("cancelButton"),
  paperForm: document.getElementById("paperForm"),
  figureList: document.getElementById("figureList"),
  addFigureButton: document.getElementById("addFigureButton"),
  figureFileInput: document.getElementById("figureFileInput"),
  importModal: document.getElementById("importModal"),
  closeImport: document.getElementById("closeImport"),
  cancelImport: document.getElementById("cancelImport"),
  parseImport: document.getElementById("parseImport"),
  importFile: document.getElementById("importFile"),
  dropZone: document.getElementById("dropZone"),
  importStatus: document.getElementById("importStatus"),
  lightbox: document.getElementById("lightbox"),
  closeLightbox: document.getElementById("closeLightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxCaption: document.getElementById("lightboxCaption")
};

function loadPapers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        if (!parsed.some((item) => item.id === "alphafold-2021")) {
          const alphaFold = fallbackPapers.find((item) => item.id === "alphafold-2021");
          if (alphaFold) parsed.push(JSON.parse(JSON.stringify(alphaFold)));
        }
        return parsed.map((paper) => {
          const fallback = fallbackPapers.find((item) => item.id === paper.id);
          const figures = Array.isArray(paper.figures) ? paper.figures : [];
          if (fallback && !figures.length) {
            paper.figures = fallback.figures.map((fig) => ({ ...fig }));
          }
          paper.figures = paper.figures || [];
          paper.category = paper.category || (fallback && fallback.category) || "";
          paper.venueLevel = paper.venueLevel || (fallback && fallback.venueLevel) || "";
          paper.authorIntro = paper.authorIntro || (fallback && fallback.authorIntro) || "";
          return paper;
        });
      }
    }
  } catch (err) {
    console.warn("无法读取本地文献数据，使用内置示例。", err);
  }
  return fallbackPapers;
}

function savePapers() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.papers));
    return true;
  } catch (err) {
    console.error(err);
    window.alert("本地存储空间不足：请删除部分论文或减少关键图数量后再保存。");
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeTags(value) {
  const raw = Array.isArray(value) ? value : String(value || "");
  return raw
    .split(/[,，;；]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function normalizeLink(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  return /^https?:\/\//i.test(raw) ? raw : "https://" + raw;
}

function searchText(paper) {
  return [
    paper.title,
    paper.authors,
    paper.category,
    paper.venueLevel,
    paper.authorIntro,
    paper.venue,
    paper.tags.join(" "),
    paper.problem,
    paper.contribution,
    paper.method,
    (paper.figures || []).map((fig) => fig.caption).join(" ")
  ]
    .join(" ")
    .toLowerCase();
}

function renderTags(tags) {
  return tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
}

function renderCategories() {
  const counts = {};
  state.papers.forEach((paper) => {
    const key = paper.category || "__none__";
    counts[key] = (counts[key] || 0) + 1;
  });

  const items = [
    { label: "全部文献", key: "all", count: state.papers.length },
    ...categories.map((name) => ({ label: name, key: name, count: counts[name] || 0 })),
    ...(counts["__none__"]
      ? [{ label: "未分类", key: "__none__", count: counts["__none__"] }]
      : [])
  ];

  els.categoryList.innerHTML = items
    .map(
      (item) => `
        <button class="category-item${state.activeCategory === item.key ? " active" : ""}" type="button" data-category="${escapeHtml(item.key)}">
          <span class="category-name">${escapeHtml(item.label)}</span>
          <span class="category-count">${item.count}</span>
        </button>
      `
    )
    .join("");
}

function renderCategoryOptions() {
  const select = els.paperForm.elements.category;
  if (!select) return;
  select.innerHTML =
    '<option value="">未分类</option>' +
    categories.map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
}

function renderList() {
  const query = state.query.trim().toLowerCase();
  const filtered = state.papers.filter((paper) => {
    const matchQuery = query ? searchText(paper).includes(query) : true;
    let matchCategory = true;
    if (state.activeCategory === "all") matchCategory = true;
    else if (state.activeCategory === "__none__") matchCategory = !paper.category;
    else matchCategory = paper.category === state.activeCategory;
    return matchQuery && matchCategory;
  });
  els.paperCount.textContent = `${filtered.length} / ${state.papers.length} 篇`;

  if (!filtered.length) {
    els.paperList.innerHTML =
      '<div class="empty-state" style="min-height:120px"><span>没有匹配的论文</span></div>';
    return;
  }

  els.paperList.innerHTML = filtered
    .map((paper) => {
      const active = paper.id === state.activeId ? " active" : "";
      return `
        <div class="paper-item${active}" data-id="${escapeHtml(paper.id)}">
          <button class="paper-select" type="button" data-id="${escapeHtml(paper.id)}">
            <span class="paper-item-title">${escapeHtml(paper.title)}</span>
            <span class="paper-item-meta">${escapeHtml(paper.venue || "未标注出处")}${paper.category ? " · " + escapeHtml(paper.category) : ""}</span>
            <span class="tags">${renderTags(paper.tags)}</span>
          </button>
          <button class="paper-delete" type="button" data-delete="${escapeHtml(paper.id)}" aria-label="删除 ${escapeHtml(paper.title)}" title="删除">
            ${icons.trash}
          </button>
        </div>
      `;
    })
    .join("");
}

function renderMapRow(index, step, paper) {
  return `
    <div class="map-row">
      <div class="map-label">
        <span class="map-index">${index}</span>
        <div>
          <h3>${step.en}</h3>
          <p>${escapeHtml(step.zh)}</p>
        </div>
      </div>
      <p class="map-body">${escapeHtml(paper[step.key] || "—")}</p>
    </div>
  `;
}

function renderKeyFigures(paper) {
  const figures = (paper.figures || []).filter((fig) => fig.src);
  if (!figures.length) return "";
  return `
    <section class="key-figures">
      <div class="map-heading">
        <h2>Key Figures</h2>
        <span>最贴近文章主题的关键图</span>
      </div>
      <div class="figures-grid">
        ${figures
          .map(
            (fig, index) => `
              <figure class="figure-tile">
                <button class="figure-thumb" type="button" data-figure="${index}" aria-label="查看大图">
                  <img src="${escapeHtml(fig.src)}" alt="${escapeHtml(fig.caption || `关键图 ${index + 1}`)}" loading="lazy">
                </button>
                <figcaption>${escapeHtml(fig.caption || `Fig. ${index + 1}`)}</figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderDetail() {
  const paper = state.papers.find((item) => item.id === state.activeId);

  if (!paper) {
    els.detail.innerHTML = `
      <div class="empty-state">
        ${icons.empty}
        <div>
          <strong>还没有论文</strong>
          <p>点击右上角「上传文献」或「新增论文」开始建立文献库。</p>
        </div>
      </div>
    `;
    return;
  }

  const link = paper.link
    ? `
      <a class="link-button" href="${escapeHtml(paper.link)}" target="_blank" rel="noopener">
        ${icons.external}
        <span>${escapeHtml(paper.link)}</span>
      </a>
    `
    : "";

  els.detail.innerHTML = `
    <article class="detail">
      <header class="detail-header">
        <div class="eyebrow">PAPER</div>
        <h1 class="detail-title">${escapeHtml(paper.title)}</h1>
        <p class="authors">${escapeHtml(paper.authors || "未填写作者")}</p>
        ${paper.authorIntro ? `<p class="author-intro">第一作者 · ${escapeHtml(paper.authorIntro)}</p>` : ""}
        <div class="meta-row">
          <span class="meta-item">${escapeHtml(paper.venue || "未标注出处")}</span>
          ${paper.venueLevel ? `<span class="level-badge" data-level="${escapeHtml(paper.venueLevel)}">${escapeHtml(paper.venueLevel)}</span>` : ""}
          ${paper.category ? `<span class="category-chip">${escapeHtml(paper.category)}</span>` : ""}
          ${link}
          <span class="detail-actions">
            <button class="btn" type="button" data-action="edit">${icons.pencil}编辑</button>
            <button class="btn btn-danger" type="button" data-action="delete">${icons.trash}删除</button>
          </span>
        </div>
        <div class="tags">${renderTags(paper.tags)}</div>
      </header>

      ${renderKeyFigures(paper)}

      <section class="research-map">
        <div class="map-heading">
          <h2>Research Map</h2>
          <span>论文研究地图</span>
        </div>
        ${mapSteps.map((step, index) => renderMapRow(index + 1, step, paper)).join("")}
        <div class="map-citations">
          <div class="cite-col">
            <h3>Backward citations to check</h3>
            <p>${escapeHtml(paper.backward || "—")}</p>
          </div>
          <div class="cite-col">
            <h3>Forward citations to check</h3>
            <p>${escapeHtml(paper.forward || "—")}</p>
          </div>
        </div>
      </section>
    </article>
  `;
}

function renderAll() {
  renderCategories();
  renderList();
  renderDetail();
}

function renderFigureList() {
  els.figureList.innerHTML = state.figureDrafts
    .map(
      (fig, index) => `
        <div class="figure-item">
          <img src="${escapeHtml(fig.src)}" alt="">
          <input type="text" data-caption="${index}" value="${escapeHtml(fig.caption)}" placeholder="图注 / 说明">
          <button class="figure-remove" type="button" data-remove="${index}">移除</button>
        </div>
      `
    )
    .join("");
}

function openModal(paper, options = {}) {
  state.editingId = paper && !options.draft ? paper.id : null;
  els.modalTitle.textContent = options.draft ? "编辑自动生成的草稿" : paper ? "编辑论文" : "新增论文";
  els.modalNote.textContent = options.note || "";
  els.modalNote.hidden = !options.note;
  els.paperForm.reset();

  const target = paper || {};
  const fields = [
    "title",
    "authors",
    "category",
    "venueLevel",
    "authorIntro",
    "venue",
    "link",
    "tags",
    "problem",
    "contribution",
    "method",
    "evidence",
    "limitations",
    "followup",
    "backward",
    "forward"
  ];

  fields.forEach((key) => {
    const input = els.paperForm.elements[key];
    if (!input) return;
    const value = key === "tags" ? (target.tags || []).join(", ") : target[key] || "";
    input.value = value;
  });

  state.figureDrafts = (target.figures || []).map((fig) => ({
    src: fig.src || "",
    caption: fig.caption || ""
  }));
  renderFigureList();

  els.modal.hidden = false;
  document.body.classList.add("modal-open");
  els.paperForm.elements.title.focus();
}

function closeModal() {
  els.modal.hidden = true;
  state.editingId = null;
  state.figureDrafts = [];
  if (els.importModal.hidden) document.body.classList.remove("modal-open");
}

function handleFormSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(els.paperForm).entries());
  data.tags = normalizeTags(data.tags);
  data.link = normalizeLink(data.link);
  data.figures = state.figureDrafts
    .map((fig) => ({ src: fig.src, caption: fig.caption.trim() }))
    .filter((fig) => fig.src);

  if (state.editingId) {
    const index = state.papers.findIndex((item) => item.id === state.editingId);
    if (index !== -1) state.papers[index] = { ...state.papers[index], ...data };
  } else {
    const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    state.papers.push({ ...data, id });
    state.activeId = id;
  }

  if (!savePapers()) return;
  renderAll();
  closeModal();
}

function handleDetailAction(action) {
  if (action === "edit") {
    const paper = state.papers.find((item) => item.id === state.activeId);
    if (paper) openModal(paper);
  }

  if (action === "delete") {
    deletePaper(state.activeId);
  }
}

function deletePaper(id) {
  const paper = state.papers.find((item) => item.id === id);
  if (!paper) return;
  if (!window.confirm(`确定删除「${paper.title}」吗？`)) return;
  state.papers = state.papers.filter((item) => item.id !== paper.id);
  if (state.activeId === paper.id) {
    state.activeId = state.papers[0] ? state.papers[0].id : null;
  }
  savePapers();
  renderAll();
}

function openLightbox(index) {
  const paper = state.papers.find((item) => item.id === state.activeId);
  const fig = paper && paper.figures ? paper.figures[index] : null;
  if (!fig || !fig.src) return;
  els.lightboxImage.src = fig.src;
  els.lightboxImage.alt = fig.caption || "论文关键图";
  els.lightboxCaption.textContent = fig.caption || "";
  els.lightbox.hidden = false;
}

function closeLightbox() {
  els.lightbox.hidden = true;
  els.lightboxImage.src = "";
  els.lightboxCaption.textContent = "";
}

function fileToImageDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openImportModal() {
  state.importFile = null;
  els.importFile.value = "";
  els.importStatus.hidden = true;
  els.importModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeImportModal() {
  els.importModal.hidden = true;
  if (els.modal.hidden) document.body.classList.remove("modal-open");
}

function showImportStatus(message, type = "") {
  els.importStatus.textContent = message;
  els.importStatus.className = "import-status" + (type ? ` ${type}` : "");
  els.importStatus.hidden = false;
}

function sentenceList(text) {
  return (
    text.match(/[^.!?。！？]+[.!?。！？]+/g) || []
  )
    .map((sentence) => sentence.trim().replace(/\s+/g, " "))
    .filter(Boolean);
}

function pickSentences(sentences, patterns, max = 3) {
  const hits = sentences.filter((sentence) =>
    patterns.some((pattern) => sentence.toLowerCase().includes(pattern))
  );
  return hits.slice(0, max).join(" ");
}

function extractTitle(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const abstractIndex = lines.findIndex((line) => /^abstract\b/i.test(line));
  const usable = abstractIndex > 0 ? lines.slice(0, abstractIndex) : lines.slice(0, 4);
  let title = usable[0] || "";
  const second = usable[1] || "";
  if (
    title &&
    second &&
    !title.endsWith(".") &&
    !/,\s*[A-Z][a-z]/.test(second) &&
    second.length < 140 &&
    !/\b(?:19|20)\d{2}\b/.test(second) &&
    !/university|institute|arxiv|research/i.test(second)
  ) {
    title += " " + second;
  }
  if (title.length < 5 || title.length > 180) {
    const candidate = lines.find(
      (line) =>
        line.length >= 10 &&
        line.length <= 180 &&
        !/\b(?:19|20)\d{2}\b/.test(line) &&
        !/^abstract\b/i.test(line)
    );
    if (candidate) title = candidate;
  }
  return title.trim();
}

function extractAuthors(text) {
  const lower = text.toLowerCase();
  const abstractIndex = lower.indexOf("abstract");
  const head = abstractIndex > -1 ? text.slice(0, abstractIndex) : text.slice(0, 1200);
  const title = extractTitle(text);
  const lines = head
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter(Boolean);
  const skip = (line) =>
    !line ||
    line.includes("©") ||
    line.includes("arXiv") ||
    /\b(?:19|20)\d{2}\b/.test(line) ||
    /university|institute|research|college|school|department|google|berkeley/i.test(line) ||
    title.includes(line.slice(0, Math.min(40, line.length)));

  const authorLines = lines.filter((line) => !skip(line)).slice(0, 3);
  let authors = authorLines
    .join(", ")
    .replace(/\s*\d+\??\s*/g, " ")
    .replace(/[•*†‡§¶∗]+/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/,\s*,/g, ",")
    .trim();
  if (authors.length > 260) authors = authors.slice(0, 260);
  return authors;
}

function extractAbstract(text) {
  const match = text.match(
    /\babstract\b[:\s]*([\s\S]*?)(?=\b(?:keywords|index terms|ccs concepts)\b|\b1\s+introduction\b|\breferences\b)/i
  );
  return match ? match[1].trim() : "";
}

function extractKeywords(text) {
  const match = text.match(/\b(?:keywords|key words|index terms)\b[:\s]*([^\n]+)/i);
  return match ? normalizeTags(match[1]) : [];
}

function extractArxivId(text) {
  const match = text.match(/arXiv\s*:\s*([\d.]+)/i);
  return match ? match[1] : "";
}

function extractVenueYear(text) {
  const head = text.slice(0, 3000);
  const venueMatch = head.match(
    /\b(?:ECCV|CVPR|ICCV|NeurIPS|ICLR|ICML|SIGGRAPH|AAAI|ACL|EMNLP|NAACL|IJCAI|BMVC)\s*(?:19|20)\d{2}\b/i
  );
  if (venueMatch) return venueMatch[0];
  const yearMatch = head.match(/\b(?:19|20)\d{2}\b/);
  const arxiv = extractArxivId(text);
  if (arxiv) {
    const arxivYear = Number(arxiv.slice(0, 2));
    if (arxivYear >= 19 && arxivYear <= 99) return `arXiv ${2000 + arxivYear}`;
  }
  return yearMatch ? yearMatch[0] : "";
}

function extractReferences(text) {
  const index = text.search(/\breferences\b/i);
  if (index === -1) return "";
  const refLines = text
    .slice(index + 10)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const refs = [];
  for (const line of refLines) {
    if (/^\d+\./.test(line)) {
      refs.push(line.replace(/^\d+\.\s*/, ""));
      if (refs.length >= 8) break;
    }
  }
  return refs.join("\n");
}

function buildPaperFromText(text, filename) {
  const abstract = extractAbstract(text);
  const abstractStart = text.toLowerCase().indexOf("abstract");
  const context =
    abstract +
    " " +
    (abstractStart > -1 ? text.slice(abstractStart + 8, abstractStart + 2800) : text.slice(0, 2400));
  const sentences = sentenceList(context);
  const arxiv = extractArxivId(text);
  const doiMatch = text.match(/doi\s*:\s*(10\.\d{4,9}\/[-._;()/:A-Z0-9]+)/i);

  return {
    title: extractTitle(text) || filename.replace(/\.[^.]+$/, ""),
    authors: extractAuthors(text),
    venue: extractVenueYear(text),
    link: arxiv
      ? `https://arxiv.org/abs/${arxiv}`
      : doiMatch
        ? `https://doi.org/${doiMatch[1]}`
        : "",
    tags: extractKeywords(text),
    problem:
      pickSentences(sentences, [
        "problem",
        "challenge",
        "existing",
        "prior work",
        "limitation",
        "however",
        "difficult",
        "long-standing"
      ]) ||
      sentences.slice(0, 2).join(" "),
    contribution: pickSentences(sentences, [
      "we present",
      "we propose",
      "we introduce",
      "we develop",
      "contribution",
      "novel",
      "our method",
      "this paper"
    ]),
    method: pickSentences(sentences, [
      "method",
      "approach",
      "framework",
      "architecture",
      "network",
      "we use",
      "consists of",
      "algorithm"
    ]),
    evidence: pickSentences(sentences, [
      "experiment",
      "evaluate",
      "result",
      "outperform",
      "state-of-the-art",
      "achieve",
      "dataset",
      "demonstrate"
    ]),
    limitations: pickSentences(sentences, [
      "limitation",
      "however",
      "future work",
      "require",
      "expensive",
      "slow",
      "trade-off",
      "tradeoff",
      "cannot",
      "difficult"
    ]),
    followup: pickSentences(sentences, [
      "future work",
      "future direction",
      "next step",
      "could be extended",
      "potential",
      "possible direction"
    ]),
    backward:
      extractReferences(text) || "待补充：可在参考文献列表中逐条核对与本文关系最密切的早期工作。",
    forward: "待追踪：可在 Google Scholar / Semantic Scholar 中检索引用本文的后续工作。",
    figures: []
  };
}

function normalizeImported(item) {
  return {
    id: item.id || "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    title: String(item.title || ""),
    authors: String(item.authors || ""),
    category: String(item.category || ""),
    venueLevel: String(item.venueLevel || ""),
    authorIntro: String(item.authorIntro || ""),
    venue: String(item.venue || ""),
    link: normalizeLink(item.link),
    tags: normalizeTags(item.tags),
    problem: String(item.problem || ""),
    contribution: String(item.contribution || ""),
    method: String(item.method || ""),
    evidence: String(item.evidence || ""),
    limitations: String(item.limitations || ""),
    followup: String(item.followup || ""),
    backward: String(item.backward || ""),
    forward: String(item.forward || ""),
    figures: Array.isArray(item.figures)
      ? item.figures
          .map((fig) => ({ src: String(fig.src || ""), caption: String(fig.caption || "") }))
          .filter((fig) => fig.src)
      : []
  };
}

function getFileKind(file) {
  const name = file.name.toLowerCase();
  if (file.type === "application/json" || name.endsWith(".json")) return "json";
  if (file.type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  return "text";
}

async function parsePdfText(buffer) {
  if (!window.pdfjsLib) {
    throw new Error("PDF 解析器未加载，请检查网络后重试，或改用 TXT / Markdown 文件。");
  }
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const pageTexts = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const lines = [];
    let current = "";
    for (const item of content.items) {
      current += item.str;
      if (item.hasEOL) {
        lines.push(current);
        current = "";
      }
    }
    if (current) lines.push(current);
    pageTexts.push(lines.join("\n"));
  }
  return pageTexts.join("\n\n");
}

async function handleImport(file) {
  const kind = getFileKind(file);
  if (kind === "json") {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const list = Array.isArray(parsed) ? parsed : [parsed];
    let added = 0;
    for (const item of list) {
      if (!item || typeof item !== "object" || !item.title) continue;
      state.papers.push(normalizeImported(item));
      added++;
    }
    if (!added) throw new Error("JSON 中未找到有效的论文数据。");
    state.activeId = state.papers[state.papers.length - 1].id;
    savePapers();
    renderAll();
    showImportStatus(`已导入 ${added} 篇文献。`, "success");
    return;
  }

  const text = kind === "pdf" ? await parsePdfText(await file.arrayBuffer()) : await file.text();
  const draft = buildPaperFromText(text, file.name);
  closeImportModal();
  openModal(draft, {
    draft: true,
    note: "已根据文件自动生成草稿：标题、作者、摘要和关键点为自动提取结果，请检查并补充后再保存。"
  });
}

function init() {
  state.papers = loadPapers();
  state.activeId = state.papers[0] ? state.papers[0].id : null;

  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    renderList();
  });

  els.paperList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete]");
    if (deleteButton) {
      deletePaper(deleteButton.dataset.delete);
      return;
    }
    const item = event.target.closest(".paper-item");
    if (!item) return;
    state.activeId = item.dataset.id;
    renderList();
    renderDetail();
  });

  els.categoryList.addEventListener("click", (event) => {
    const item = event.target.closest("[data-category]");
    if (!item) return;
    state.activeCategory = item.dataset.category;
    renderCategories();
    renderList();
  });

  els.detail.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) return handleDetailAction(button.dataset.action);
    const thumb = event.target.closest("[data-figure]");
    if (thumb) openLightbox(Number(thumb.dataset.figure));
  });

  els.addButton.addEventListener("click", () => openModal(null));
  els.closeModal.addEventListener("click", closeModal);
  els.cancelButton.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (event) => {
    if (event.target.dataset.close !== undefined) closeModal();
  });

  els.importButton.addEventListener("click", openImportModal);
  els.closeImport.addEventListener("click", closeImportModal);
  els.cancelImport.addEventListener("click", closeImportModal);
  els.importModal.addEventListener("click", (event) => {
    if (event.target.dataset.close !== undefined) closeImportModal();
  });
  els.parseImport.addEventListener("click", async () => {
    if (!state.importFile) {
      showImportStatus("请先选择或拖入一个文件。", "danger");
      return;
    }
    try {
      await handleImport(state.importFile);
    } catch (err) {
      console.error(err);
      showImportStatus("解析失败：" + err.message, "danger");
    }
  });

  els.importFile.addEventListener("change", () => {
    const file = els.importFile.files[0];
    if (file) {
      state.importFile = file;
      showImportStatus(`已选择：${file.name}`, "success");
    }
  });
  els.dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    els.dropZone.classList.add("dragging");
  });
  els.dropZone.addEventListener("dragleave", () => {
    els.dropZone.classList.remove("dragging");
  });
  els.dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    els.dropZone.classList.remove("dragging");
    const file = event.dataTransfer.files[0];
    if (file) {
      state.importFile = file;
      showImportStatus(`已选择：${file.name}`, "success");
    }
  });

  els.figureFileInput.addEventListener("change", async () => {
    const files = Array.from(els.figureFileInput.files || []);
    for (const file of files) {
      try {
        const src = await fileToImageDataUrl(file);
        state.figureDrafts.push({ src, caption: file.name.replace(/\.[^.]+$/, "") });
      } catch (err) {
        console.warn("图片读取失败", err);
      }
    }
    renderFigureList();
    els.figureFileInput.value = "";
  });
  els.addFigureButton.addEventListener("click", () => els.figureFileInput.click());
  els.figureList.addEventListener("input", (event) => {
    if (!event.target.matches("[data-caption]")) return;
    const index = Number(event.target.dataset.caption);
    if (state.figureDrafts[index]) state.figureDrafts[index].caption = event.target.value;
  });
  els.figureList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    state.figureDrafts.splice(Number(button.dataset.remove), 1);
    renderFigureList();
  });

  els.closeLightbox.addEventListener("click", closeLightbox);
  els.lightbox.addEventListener("click", (event) => {
    if (event.target.dataset.close !== undefined) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!els.lightbox.hidden) closeLightbox();
    else if (!els.importModal.hidden) closeImportModal();
    else if (!els.modal.hidden) closeModal();
  });

  els.paperForm.addEventListener("submit", handleFormSubmit);
  renderCategoryOptions();
  renderAll();
}

init();
