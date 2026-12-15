// ==============================================================================
// SAFE BILINGUAL DATA LOCALIZATION HELPERS
// Overlays lazy-loaded English translation maps onto base data objects when
// language === 'en', with safe fallback to base fields when not yet loaded.
// ==============================================================================

export function localizeRoadmapMeta(meta, lang, enContent) {
  if (lang !== 'en' || !enContent?.roadmap?.meta) return meta;
  const en = enContent.roadmap.meta;
  return {
    ...meta,
    ...en,
    portfolioRepos: (meta.portfolioRepos || []).map((repo) => ({
      ...repo,
      ...(en.portfolioRepos?.[repo.name] || {})
    }))
  };
}

export function localizeRoadmapTopic(topic, lang, enContent) {
  if (!topic || lang !== 'en' || !enContent?.roadmap?.topics?.[topic.id]) return topic;
  const en = enContent.roadmap.topics[topic.id];
  return {
    ...topic,
    title: en.title ?? topic.title,
    objectives: en.objectives ?? topic.objectives,
    bestPractices: en.bestPractices ?? topic.bestPractices,
    commonFailures: en.commonFailures ?? topic.commonFailures,
    masteryCriteria: en.masteryCriteria ?? topic.masteryCriteria,
    whatYouDo: en.whatYouDo ?? topic.whatYouDo,
    deliverable: en.deliverable ?? topic.deliverable,
    exampleCode: en.exampleCode ?? topic.exampleCode,
    subtasks: (topic.subtasks || []).map((sub) => {
      const subEn = en.subtasks?.[sub.id];
      return subEn
        ? {
            ...sub,
            text: subEn.text ?? sub.text,
            details: subEn.details ?? sub.details,
            hint: subEn.hint ?? sub.hint
          }
        : sub;
    })
  };
}

export function localizeRoadmapModule(mod, lang, enContent) {
  if (!mod || lang !== 'en') return mod;
  const modEn = enContent?.roadmap?.modules?.[mod.id];
  return {
    ...mod,
    badge: modEn?.badge ?? mod.badge,
    title: modEn?.title ?? mod.title,
    subtitle: modEn?.subtitle ?? mod.subtitle,
    monthRange: modEn?.monthRange ?? mod.monthRange,
    sections: modEn?.sections
      ? (mod.sections || []).map((s, idx) => ({
          ...s,
          title: modEn.sections[idx] ?? s.title
        }))
      : mod.sections,
    topics: (mod.topics || []).map((t) => localizeRoadmapTopic(t, lang, enContent))
  };
}

export function localizeBonusTrack(bonus, lang, enContent) {
  if (!bonus || lang !== 'en' || !enContent?.roadmap?.bonusTrack) return bonus;
  const en = enContent.roadmap.bonusTrack;
  return {
    ...bonus,
    title: en.title ?? bonus.title,
    description: en.description ?? bonus.description
  };
}

export function localizeHiveboxData(hbData, lang, enContent) {
  if (!hbData || lang !== 'en' || !enContent?.hivebox) return hbData;
  const en = enContent.hivebox;
  return {
    ...hbData,
    title: en.title ?? hbData.title,
    overview: en.overview ?? hbData.overview,
    kanbanBoard: hbData.kanbanBoard
      ? {
          ...hbData.kanbanBoard,
          columns: (hbData.kanbanBoard.columns || []).map((col) => {
            const colEn = en.kanbanColumns?.[col.id];
            return colEn ? { ...col, ...colEn } : col;
          })
        }
      : hbData.kanbanBoard,
    phases: (hbData.phases || []).map((phase) => {
      const pEn = en.phases?.[phase.id];
      if (!pEn) return phase;
      return {
        ...phase,
        title: pEn.title ?? phase.title,
        dependencies: pEn.dependencies ?? phase.dependencies,
        purpose: pEn.purpose ?? phase.purpose,
        bestPractices: pEn.bestPractices ?? phase.bestPractices,
        requiredTasks: pEn.requiredTasks ?? phase.requiredTasks,
        optionalEnhancements: pEn.optionalEnhancements ?? phase.optionalEnhancements,
        acceptanceCriteria: pEn.acceptanceCriteria ?? phase.acceptanceCriteria,
        definitionOfDone: pEn.definitionOfDone ?? phase.definitionOfDone,
        commonFailures: pEn.commonFailures ?? phase.commonFailures,
        exampleImplementation: pEn.exampleImplementation ?? phase.exampleImplementation,
        deliverables: (phase.deliverables || []).map((del) => {
          const dEn = pEn.deliverables?.[del.id];
          return dEn
            ? {
                ...del,
                text: dEn.text ?? del.text,
                details: dEn.details ?? del.details,
                hint: dEn.hint ?? del.hint
              }
            : del;
        })
      };
    })
  };
}

export function localizeCapstoneData(capstone, lang, enContent) {
  if (!capstone || lang !== 'en' || !enContent?.hivebox?.capstone) return capstone;
  const en = enContent.hivebox.capstone;
  return {
    ...capstone,
    repoHint: en.repoHint ?? capstone.repoHint,
    title: en.title ?? capstone.title,
    subtitle: en.subtitle ?? capstone.subtitle,
    purpose: en.purpose ?? capstone.purpose,
    bestPractices: en.bestPractices ?? capstone.bestPractices,
    acceptanceCriteria: en.acceptanceCriteria ?? capstone.acceptanceCriteria,
    definitionOfDone: en.definitionOfDone ?? capstone.definitionOfDone,
    commonFailures: en.commonFailures ?? capstone.commonFailures,
    whySeparate: en.whySeparate ?? capstone.whySeparate,
    exampleImplementation: en.exampleImplementation ?? capstone.exampleImplementation,
    autoteleBase: capstone.autoteleBase
      ? {
          ...capstone.autoteleBase,
          upgrades: en.autoteleUpgrades ?? capstone.autoteleBase.upgrades
        }
      : capstone.autoteleBase,
    deliverables: (capstone.deliverables || []).map((del) => {
      const dEn = en.deliverables?.[del.id];
      return dEn
        ? {
            ...del,
            text: dEn.text ?? del.text,
            details: dEn.details ?? del.details,
            hint: dEn.hint ?? del.hint
          }
        : del;
    })
  };
}

export function localizeContainerAudit(auditList, lang, enContent) {
  if (!Array.isArray(auditList) || lang !== 'en' || !enContent?.hivebox?.audit) {
    return auditList;
  }
  const map = enContent.hivebox.audit;
  return auditList.map((item) => {
    const en = map[item.id];
    return en
      ? {
          ...item,
          title: en.title ?? item.title,
          whatYouDo: en.whatYouDo ?? item.whatYouDo,
          example: en.example ?? item.example
        }
      : item;
  });
}

export function localizePlaybookDecisions(decisions, lang, enContent) {
  if (!Array.isArray(decisions) || lang !== 'en' || !enContent?.playbook) {
    return decisions;
  }
  const map = enContent.playbook;
  return decisions.map((dec) => {
    const en = map[dec.step];
    return en ? { ...dec, ...en } : dec;
  });
}

export function localizeCareerData({ note, stages, salary, timeline }, lang, enContent) {
  if (lang !== 'en' || !enContent?.career) {
    return { note, stages, salary, timeline };
  }
  const en = enContent.career;
  return {
    note: en.benchmarkNote ?? note,
    stages: (stages || []).map((st) => {
      const sEn = en.stages?.[st.id];
      return sEn ? { ...st, ...sEn } : st;
    }),
    salary: salary
      ? {
          ...salary,
          ...(en.salary || {}),
          markets: (salary.markets || []).map((m, idx) => ({
            ...m,
            ...(en.salary?.markets?.[idx] || {})
          }))
        }
      : salary,
    timeline: (timeline || []).map((item) => {
      const tEn = en.timeline?.[item.id];
      return tEn ? { ...item, ...tEn } : item;
    })
  };
}

export function localizeResources(catalog, lang, enContent) {
  if (!Array.isArray(catalog) || lang !== 'en' || !enContent?.resources) {
    return catalog;
  }
  const map = enContent.resources;
  return catalog.map((res) => {
    const descEn = map[res.id];
    return descEn ? { ...res, description: descEn } : res;
  });
}

export function localizeQuizModules(modules, lang, enContent) {
  if (!Array.isArray(modules) || lang !== 'en' || !enContent?.quiz) {
    return modules;
  }
  const map = enContent.quiz;
  return modules.map((mod) => {
    const mEn = map[mod.moduleId];
    if (!mEn) return mod;
    return {
      ...mod,
      title: mEn.title ?? mod.title,
      description: mEn.description ?? mod.description,
      questions: (mod.questions || []).map((q) => {
        const qEn = mEn.questions?.[q.id];
        return qEn
          ? {
              ...q,
              topic: qEn.topic ?? q.topic,
              question: qEn.question ?? q.question,
              options: qEn.options ?? q.options,
              hint: qEn.hint ?? q.hint,
              explanation: qEn.explanation ?? q.explanation
            }
          : q;
      })
    };
  });
}
