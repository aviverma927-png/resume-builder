// ========================================
// AI Resume & Portfolio Builder — AI Suggestions Engine
// ========================================

const ACTION_VERBS = [
  'Spearheaded', 'Architected', 'Engineered', 'Orchestrated', 'Championed',
  'Pioneered', 'Streamlined', 'Accelerated', 'Transformed', 'Optimized',
  'Implemented', 'Developed', 'Designed', 'Led', 'Managed',
  'Automated', 'Delivered', 'Increased', 'Reduced', 'Launched',
  'Built', 'Created', 'Established', 'Resolved', 'Collaborated',
];

const WEAK_VERBS = [
  'helped', 'worked on', 'was responsible for', 'did', 'made',
  'assisted with', 'handled', 'took care of', 'was involved in',
  'participated in', 'contributed to', 'supported', 'used',
];

const ENHANCEMENT_RULES = [
  {
    id: 'weak-verbs',
    label: 'Stronger Action Verbs',
    detect: (text) => WEAK_VERBS.some(v => text.toLowerCase().includes(v)),
    enhance: (text) => {
      let enhanced = text;
      WEAK_VERBS.forEach(weak => {
        const regex = new RegExp(`\\b${weak}\\b`, 'gi');
        if (regex.test(enhanced)) {
          const replacement = ACTION_VERBS[Math.floor(Math.random() * 10)];
          enhanced = enhanced.replace(regex, replacement);
        }
      });
      return enhanced;
    },
  },
  {
    id: 'quantify',
    label: 'Add Quantifiable Results',
    detect: (text) => !(/\d+%|\d+x|\$\d+|\d+ (users|clients|customers|team|members|projects)/).test(text) && text.length > 20,
    enhance: (text) => {
      const metrics = [
        'resulting in a 30% improvement in efficiency',
        'serving 10,000+ users',
        'reducing processing time by 40%',
        'increasing team productivity by 25%',
        'saving approximately $50K annually',
        'achieving 99.9% uptime',
        'boosting performance by 3x',
      ];
      const metric = metrics[Math.floor(Math.random() * metrics.length)];
      return text.replace(/\.$/, '') + ', ' + metric + '.';
    },
  },
  {
    id: 'passive-voice',
    label: 'Active Voice',
    detect: (text) => /(was|were|been|being)\s+(developed|created|built|designed|managed|made|done|written)/i.test(text),
    enhance: (text) => {
      return text
        .replace(/was developed/gi, 'Developed')
        .replace(/was created/gi, 'Created')
        .replace(/was built/gi, 'Built')
        .replace(/was designed/gi, 'Designed')
        .replace(/was managed/gi, 'Managed')
        .replace(/were developed/gi, 'Developed')
        .replace(/were created/gi, 'Created');
    },
  },
  {
    id: 'brevity',
    label: 'More Concise',
    detect: (text) => text.length > 150,
    enhance: (text) => {
      return text
        .replace(/in order to/gi, 'to')
        .replace(/due to the fact that/gi, 'because')
        .replace(/at this point in time/gi, 'now')
        .replace(/for the purpose of/gi, 'to')
        .replace(/on a daily basis/gi, 'daily')
        .replace(/in the event that/gi, 'if')
        .replace(/a large number of/gi, 'many')
        .replace(/the majority of/gi, 'most');
    },
  },
  {
    id: 'impact',
    label: 'Impact-Focused',
    detect: (text) => text.length > 15 && !/(impacted|improved|enhanced|boosted|increased|decreased|reduced|saved|generated|delivered)/i.test(text),
    enhance: (text) => {
      const starters = [
        'Successfully ',
        'Effectively ',
        'Strategically ',
      ];
      const starter = starters[Math.floor(Math.random() * starters.length)];
      // Capitalize first letter if not already
      const first = text.charAt(0);
      const rest = text.slice(1);
      return starter + first.toLowerCase() + rest;
    },
  },
];

export class AIEngine {
  constructor(appState) {
    this.state = appState;
    this.suggestions = [];
  }

  generateSuggestions() {
    this.suggestions = [];

    // Analyze summary
    if (this.state.summary) {
      this.analyzeField('Summary', this.state.summary, 'summary');
    }

    // Analyze experience descriptions
    if (this.state.experience) {
      this.state.experience.forEach((exp, i) => {
        if (exp.description) {
          this.analyzeField(`Experience: ${exp.title || 'Entry ' + (i + 1)}`, exp.description, `experience.${i}.description`);
        }
      });
    }

    // Analyze project descriptions
    if (this.state.projects) {
      this.state.projects.forEach((proj, i) => {
        if (proj.description) {
          this.analyzeField(`Project: ${proj.name || 'Entry ' + (i + 1)}`, proj.description, `projects.${i}.description`);
        }
      });
    }

    // If no suggestions found, add a general tip
    if (this.suggestions.length === 0) {
      this.suggestions.push({
        id: 'tip-general',
        field: 'General Tip',
        original: '',
        enhanced: 'Your resume looks great! Consider adding more specific metrics and quantifiable achievements to make an even stronger impression.',
        rule: 'General',
        path: null,
      });
    }

    return this.suggestions;
  }

  analyzeField(fieldLabel, text, path) {
    ENHANCEMENT_RULES.forEach(rule => {
      if (rule.detect(text)) {
        const enhanced = rule.enhance(text);
        if (enhanced !== text) {
          this.suggestions.push({
            id: `${path}-${rule.id}`,
            field: fieldLabel,
            original: text,
            enhanced: enhanced,
            rule: rule.label,
            path: path,
          });
        }
      }
    });
  }

  applySuggestion(suggestion) {
    if (!suggestion.path) return;

    const parts = suggestion.path.split('.');
    if (parts.length === 1) {
      // Simple field like 'summary'
      this.state[parts[0]] = suggestion.enhanced;
    } else if (parts.length === 3) {
      // Nested like 'experience.0.description'
      const arr = this.state[parts[0]];
      const idx = parseInt(parts[1]);
      if (arr && arr[idx]) {
        arr[idx][parts[2]] = suggestion.enhanced;
      }
    }
  }

  applyAll() {
    this.suggestions.forEach(s => this.applySuggestion(s));
  }
}
