function FindProxyForURL(url, host) {
    //v_10000002
    //d_02122026 
    if (
	// OpenAI
	shExpMatch(host, "api.openai.com") ||
        shExpMatch(host, "chatgpt.com") ||
	shExpMatch(host, "openai.com") || 
	shExpMatch(host, "*.oaiusercontent.com") ||
	shExpMatch(host, "oaiusercontent.com") || 

	// Primary Microsoft 365 Copilot
    shExpMatch(host, "*.copilot.microsoft.com") ||
	shExpMatch(host, "copilot.microsoft.com") ||
    shExpMatch(host, "substrate.office.com") ||
	shExpMatch(host, "substrate.svc.cloud.microsoft") ||
	shExpMatch(host, "m365.cloud.microsoft") ||
	shExpMatch(host, "copilot.cloud.microsoft") ||
	shExpMatch(host, "augloop.svc.cloud.microsoft") ||
    shExpMatch(host, "augloop.office.com") ||
    shExpMatch(host, "*.augloop.svc.cloud.microsoft") ||
    shExpMatch(host, "*.augloop.office.com") ||
	shExpMatch(host, "copilot.com") ||

        // Anthropic/Claude
        shExpMatch(host, "api.anthropic.com") ||
        shExpMatch(host, "*.anthropic.com") ||
	shExpMatch(host, "claude.ai") ||

        // Cohere
        shExpMatch(host, "cohere.com") ||
        shExpMatch(host, "*.cohere.com") ||
        shExpMatch(host, "api.cohere.ai") ||
        shExpMatch(host, "*.cohere.ai") ||

        // Hugging Face
        shExpMatch(host, "huggingface.co") ||
        shExpMatch(host, "*.huggingface.co") ||
        shExpMatch(host, "hf.co") ||
        shExpMatch(host, "*.hf.co") ||

        // GitHub Copilot
	shExpMatch(host, "api.business.githubcopilot.com") ||
	shExpMatch(host, "api.individual.githubcopilot.com") ||
	shExpMatch(host, "api.enterprise.githubcopilot.com") ||
			shExpMatch(host, "api.github.com") ||


        // Mistral
        shExpMatch(host, "mistral.ai") ||
        shExpMatch(host, "*.mistral.ai") ||
        shExpMatch(host, "chat.mistral.ai") ||
        shExpMatch(host, "api.mistral.ai") ||
        
        // Google Gemini
        shExpMatch(host, "gemini.google.com") ||
        shExpMatch(host, "*.gemini.google.com") ||
        shExpMatch(host, "business.gemini.google") ||
        shExpMatch(host, "biz-discoveryengine.googleapis.com") ||
        shExpMatch(host, "geminiweb-pa.clients6.google.com") ||

        // Grok (X.AI)
        shExpMatch(host, "grok.com") ||
        shExpMatch(host, "*.grok.com") ||
        shExpMatch(host, "x.ai") ||
        shExpMatch(host, "*.x.ai") ||
		
		// Grok Bot
		shExpMatch(host, "cursor.sh") ||
        shExpMatch(host, "*.cursor.sh") ||
		
        // Perplexity
        shExpMatch(host, "perplexity.ai") ||
        shExpMatch(host, "*.perplexity.ai") || 

	// Lovable
	shExpMatch(host, "*.lovable.dev") || 
    	shExpMatch(host, "lovable.dev") ||
    	shExpMatch(host, "*.lovable.ai") || 
    	shExpMatch(host, "lovable.ai") ||
    	shExpMatch(host, "*.loveable.dev") ||
    	shExpMatch(host, "loveable.dev") ||
	
        // Kimi (Moonshot)
        shExpMatch(host, "kimi.com") ||
        shExpMatch(host, "*.kimi.com") ||

	//duckduck
	shExpMatch(host, "duck.ai") || 
	
	// kiro
  	shExpMatch(host, "q.*.amazonaws.com") ||
        shExpMatch(host, "codewhisperer.*.amazonaws.com") ||
  	shExpMatch(host, "runtime.*.kiro.dev") ||

	// Quick aws
        shExpMatch(host, "quick.aws.com") ||
        shExpMatch(host, "enterprise.quick.aws.com") ||

	// Notion AI
	shExpMatch(host, "notion.com") ||
	shExpMatch(host, "*.notion.com") ||

	// DeepSeek
	shExpMatch(host, "*.deepseek.com") || 
    	shExpMatch(host, "deepseek.com") ||
    	shExpMatch(host, "chat.deepseek.com")) {

        return "PROXY 127.0.0.1:12400; DIRECT";
    }
    
    // For all other domains, use direct connection
    return "DIRECT";
}