Here is a puzzle. Gemma 4 E two B is a tiny open model with about two billion effective parameters. Yet its download is over seven gigabytes, and it wants eight gigabytes of memory just to start.

So why does a two billion parameter model need eight gigabytes? Because a local model is never just a pile of weights. It is three budgets on your own hardware. Compression sets the file size. Memory holds the weights and the growing context. And bandwidth decides how many words come out per second. Read those three budgets, and local models stop being guesswork.

First, what does local actually mean? It means the model weights live on your machine, and the work happens on your own chip. Nothing leaves your laptop unless you send it. That brings real benefits. Your documents stay private, the model keeps working offline, and there is no meter running for every token.

Runners make this easy. Ollama and LM Studio wrap the same core idea, a compressed file format called G G U F running on an engine like llama C P P. And because the model is open, you can inspect it, change the settings, or swap models whenever a better one appears. One caveat: some apps now blend local and cloud models, so check which one answers your prompt.

Every local model starts with a format problem. At full sixteen bit precision, Llama 3.1 eight billion takes almost fifteen gigabytes. So we compress, or quantize, each weight into fewer bits inside a G G U F file. The popular four bit mixed quant is not exactly four bits. It averages about 4.9 bits per weight, which brings that same model down to 4.6 gigabytes.

An eight bit build lands near eight gigabytes, so the four bit file is roughly half the size again. Less precision costs some accuracy. You can measure that loss with a standard score before trusting a build. For most local chat and coding tasks, that four bit build is the sweet spot between size, quality, and speed.

File size is only half the memory story. To answer, the model keeps a key value cache, one pair of vectors for every token you send. Watch the math on an eight billion parameter model with thirty six layers and eight key value heads. At sixteen bit precision, each token costs about 144 kilobytes of cache. That sounds small, until the chat grows. At thirty two thousand tokens, the cache alone is 4.5 gigabytes.

Add a four bit weight file, and the total passes nine gigabytes before overhead. Add twenty percent of headroom, and it is closer to eleven. Push the window to 128 thousand tokens and the cache balloons past eighteen gigabytes. That is why context length is really a memory dial, and why modern models use grouped or hybrid attention to shrink it.

Now, speed. A model generates each token by streaming its weights through memory, so generation is limited by memory bandwidth, not raw compute. That is why compressing the weights often makes them faster. In the official llama C P P benchmark, Llama 3.1 eight billion at full sixteen bit precision generates about 29 tokens per second.

At eight bits it reaches 51. At the four bit mixed quant it hits 72. Notice that prompt processing barely changes, because reading a long input is compute bound, while writing the answer waits on that same pipe. New architectures stretch the same idea in two directions.

Sparse expert models store every weight but activate only a fraction per token. Gemma 4 mixture of experts holds twenty five billion parameters, yet runs almost as fast as a four billion model. And labels like E two B describe compute per token, not the full file stored on disk.

So how do you choose? Start with the job, not the leaderboard. A small four billion model handles summaries, rewriting, and simple extraction on a laptop. For harder coding or reasoning, look at a larger dense model or a sparse mixture of experts model, but check that all of its weights fit comfortably in memory.

Next, pick a quant, usually the four bit mixed build, then dial context length to what the task actually needs. Always measure tokens per second on your machine, with your own prompt. Finally, choose a runner. LM Studio is friendly for desktop chat, Ollama is great for a local server and quick tests, and llama C P P gives you direct control. If the model spills out of fast memory into system memory, reduce size or context until it fits.

Let us recap the three budgets. Compression, usually a four bit quant, sets the file size. Memory has to hold the weights, the growing key value cache, and about twenty percent of headroom. And bandwidth decides how fast those tokens arrive, with smaller weights and sparse models reading less per step. Know those numbers, and you can size a local model for your own machine with confidence.

If this helped you understand local models, hit like, subscribe to Spokio Studio, and leave a comment below. Thanks for watching, and see you in the next one.
