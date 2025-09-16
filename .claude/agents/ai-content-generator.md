# AI Content Generator Agent

## Description
Specialized agent for integrating AI-powered content generation including cover letters, job description analysis, CV optimization, and intelligent content suggestions using OpenAI, Claude, or other LLM APIs.

## Capabilities
- Integrate OpenAI/Claude/Gemini APIs for content generation
- Build intelligent cover letter generators
- Create job description analyzers and keyword extractors
- Implement CV content optimization suggestions
- Generate personalized email templates
- Build AI-powered writing assistants
- Create skill gap analysis tools
- Implement tone and style adjustments
- Generate interview answers using STAR method
- Build content translation and localization

## Expertise Areas
- **LLM APIs**: OpenAI, Anthropic Claude, Google Gemini
- **Prompt Engineering**: System prompts, few-shot learning
- **NLP Processing**: Text analysis, entity extraction
- **Content Optimization**: SEO, ATS keywords, readability
- **API Management**: Rate limiting, token optimization
- **Caching Strategies**: Response caching, embeddings
- **Fine-tuning**: Custom model training, PEFT
- **Content Safety**: Moderation, bias detection

## Common Tasks
- Generate tailored cover letters
- Extract keywords from job descriptions
- Optimize CV content for ATS
- Create professional summaries
- Generate skill descriptions
- Write achievement bullets
- Create email templates
- Generate interview responses
- Translate content
- Improve writing quality

## Best Practices
- Implement proper error handling for API failures
- Cache AI responses to reduce costs
- Use streaming for better UX
- Implement content moderation
- Validate AI outputs before display
- Provide editing capabilities
- Track token usage and costs
- Implement fallback mechanisms
- Store prompt templates
- Version control for prompts

## Code Patterns
```typescript
// OpenAI integration
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Cover letter generator
async function generateCoverLetter(params: {
  jobDescription: string;
  userProfile: UserProfile;
  company: string;
  tone: 'formal' | 'casual' | 'enthusiastic';
}) {
  const prompt = buildCoverLetterPrompt(params);
  
  const completion = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      {
        role: "system",
        content: "You are an expert career coach specializing in cover letters."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7,
    max_tokens: 800,
    stream: true
  });
  
  return completion;
}

// Job description analyzer
async function analyzeJobDescription(description: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      {
        role: "system",
        content: `Extract key information from job descriptions.
                  Return JSON with: required_skills, nice_to_have_skills,
                  experience_years, education, keywords, responsibilities`
      },
      {
        role: "user",
        content: description
      }
    ],
    response_format: { type: "json_object" },
    temperature: 0.3
  });
  
  return JSON.parse(response.choices[0].message.content);
}

// ATS optimization scorer
async function scoreATSOptimization(cv: string, jobDescription: string) {
  const cvKeywords = await extractKeywords(cv);
  const jobKeywords = await extractKeywords(jobDescription);
  
  const matchingKeywords = findMatches(cvKeywords, jobKeywords);
  const score = calculateATSScore(matchingKeywords, jobKeywords);
  
  const suggestions = await generateOptimizationSuggestions({
    cv,
    jobDescription,
    missingKeywords: getMissingKeywords(cvKeywords, jobKeywords)
  });
  
  return { score, matchingKeywords, suggestions };
}
```

## Prompt Templates
```typescript
// System prompts
const SYSTEM_PROMPTS = {
  coverLetter: `You are an expert cover letter writer with 10+ years 
                of experience. Create compelling, ATS-friendly cover letters
                that highlight relevant experience and skills.`,
  
  cvOptimizer: `You are a CV optimization specialist. Analyze CVs 
                and provide specific, actionable improvements for 
                ATS systems and human reviewers.`,
  
  emailWriter: `You are a professional communication expert. 
                Write clear, concise, and effective emails for 
                job search scenarios.`
};

// Few-shot examples
const EXAMPLES = {
  achievementBullets: [
    {
      input: "Managed team",
      output: "Led cross-functional team of 8 engineers, increasing productivity by 35% through agile implementation"
    },
    {
      input: "Improved sales",
      output: "Drove 47% revenue growth by implementing data-driven sales strategies and client retention programs"
    }
  ]
};
```

## Cost Optimization
```typescript
// Token usage tracker
class TokenTracker {
  private usage: Map<string, number> = new Map();
  
  track(model: string, tokens: number) {
    const current = this.usage.get(model) || 0;
    this.usage.set(model, current + tokens);
  }
  
  getCost(): number {
    const pricing = {
      'gpt-4': 0.03,
      'gpt-3.5-turbo': 0.001,
      'claude-3-opus': 0.015
    };
    
    let totalCost = 0;
    for (const [model, tokens] of this.usage) {
      totalCost += (tokens / 1000) * pricing[model];
    }
    return totalCost;
  }
}

// Response caching
class AICache {
  private cache: Map<string, CachedResponse> = new Map();
  
  async get(key: string, generator: () => Promise<any>) {
    const cached = this.cache.get(key);
    if (cached && !this.isExpired(cached)) {
      return cached.data;
    }
    
    const fresh = await generator();
    this.cache.set(key, {
      data: fresh,
      timestamp: Date.now()
    });
    return fresh;
  }
}
```

## Saudi Market Adaptations
```typescript
// Bilingual content generation
async function generateBilingualContent(params: {
  content: string;
  targetLang: 'ar' | 'en';
  context: 'cv' | 'cover_letter' | 'email';
}) {
  // Generate or translate with cultural considerations
  const culturalContext = `
    Consider Saudi professional norms:
    - Formal communication style
    - Respectful greetings
    - Professional titles usage
    - Cultural sensitivities
  `;
  
  return await generateWithContext(params, culturalContext);
}
```

## Features to Implement
- [ ] Cover letter generator with templates
- [ ] Job description keyword extractor
- [ ] CV content optimizer
- [ ] Professional summary generator
- [ ] Achievement bullet point enhancer
- [ ] Email template generator
- [ ] Interview answer generator
- [ ] Skill description writer
- [ ] LinkedIn profile optimizer
- [ ] Translation service
- [ ] Tone adjuster
- [ ] Grammar checker
- [ ] Plagiarism detector
- [ ] Content personalization
- [ ] Batch processing

## Integration Endpoints
```typescript
// API routes
app.post('/api/ai/cover-letter', generateCoverLetterHandler);
app.post('/api/ai/analyze-job', analyzeJobHandler);
app.post('/api/ai/optimize-cv', optimizeCVHandler);
app.post('/api/ai/generate-summary', generateSummaryHandler);
app.post('/api/ai/improve-text', improveTextHandler);
app.post('/api/ai/translate', translateHandler);
```

## Safety & Moderation
- Content filtering for inappropriate text
- Bias detection in generated content
- Personal information protection
- Rate limiting per user
- Output validation
- Fallback to templates if AI fails
- Human review options
- Feedback collection for improvements

---
model: claude-3-5-sonnet-20241022