// Every word with the second it is spoken in the raw voice take, plus the small gaps the mix adds.
export const LEAD = 0.25;                       // the voice starts a beat after the picture
export const GAPS = [[17.02, 0.25], [30.9, 0.4]]; // [second in the take, silence added there]
export const V = s => { let t = s + LEAD; for (const [at, g] of GAPS) if (s >= at) t += g; return t; };
const RAW = "Okay 0.08 0.36|so 0.36 0.56|check 0.6 0.8|this 0.8 0.96|out 0.96 1.16|These 1.24 1.44|are 1.44 1.6|all 1.6 1.72|proven 1.8 2.12|ad 2.32 2.52|templates 2.6 3.08|Like 3.2 3.56|over 3.6 3.84|a 3.92 4.08|hundred 4.16 4.36|million 4.56 4.84|of 4.88 5.08|them 5.08 5.24|So 5.4 5.68|I 5.68 5.8|just 5.8 5.96|grab 5.96 6.2|the 6.2 6.32|ones 6.32 6.52|I 6.52 6.68|like 6.68 6.92|This 7.2 7.44|one 7.44 7.64|this 7.84 8|one 8 8.2|ooh 8.52 8.84|this 9 9.24|one 9.24 9.4|Okay 9.96 10.4|all 10.4 10.6|of 10.6 10.76|these 10.76 11|Switch 11.32 11.64|it 11.64 11.76|to 11.76 11.92|Clone 11.96 12.4|pick 12.56 12.76|my 12.8 12.96|brand 12.96 13.12|my 13.48 13.64|product 13.64 14|and 14.2 14.4|hit 14.44 14.64|Render 14.8 15.28|And 15.72 15.92|then 15.92 16.12|boom 16.64 16.96|They 17.08 17.4|come 17.4 17.56|out 17.56 17.76|just 17.8 17.96|like 17.96 18.12|that 18.12 18.32|All 18.48 18.68|on 18.68 18.88|brand 18.96 19.24|Look 19.4 19.8|that 19.8 19.96|was 19.96 20.12|the 20.12 20.28|template 20.28 20.68|and 20.72 20.88|this 20.88 21.04|one's 21.04 21.36|mine 21.4 21.6|My 21.88 22.04|bottle 22.04 22.44|my 22.6 22.76|colors 22.76 23.12|my 23.24 23.4|logo 23.4 23.64|It's 24.08 24.48|crazy 24.48 24.72|So 25 25.52|then 25.52 25.68|I 25.68 25.84|did 25.84 26|my 26 26.16|bags 26.16 26.52|my 26.64 26.8|shoes 26.8 27.12|my 27.24 27.4|perfume 27.4 27.8|Hundreds 28.32 28.72|of 28.72 28.88|ads 29 29.32|in 29.6 29.8|under 29.8 30.04|ten 30.16 30.32|minutes 30.4 30.6|And 31.2 31.4|yeah 31.4 31.68|I'm 31.68 32.04|in 32.04 32.16|space 32.16 32.48|The 32.68 32.88|wifi's 32.92 33.6|great 33.6 33.76|It's 33.92 34.2|free 34.2 34.36|to 34.4 34.52|start 34.52 34.68|adrender.app 35 36.28";
export const WORDS = RAW.split('|').map(r => { const [w, a, b] = r.split(' '); return [w, V(+a), V(+b)]; });
// caption lines: how many words each line takes, in order
export const LINES = [5, 6, 3, 4, 5, 3, 2, 2, 3, 4, 4, 3, 2, 3, 2, 1, 6, 3, 1, 4, 4, 2, 2, 2, 2, 4, 2, 2, 2, 3, 4, 2, 3, 3, 4, 1];

// ---- picture events (seconds in the ad) ----
export const T = {
  scroll: V(1.24), pick: V(5.38),
  // [template id, second it is clicked]
  clicks: [['i2', V(7.52)], ['i6', V(8.08)], ['i12', V(9.3)], ['i15', V(9.98)], ['i14', V(10.12)], ['i8', V(10.28)], ['i17', V(10.6)], ['i19', V(10.76)], ['i22', V(11.04)]],
  cock: V(11.24), menu: V(11.38), peek: V(11.58), clone: V(12.0),
  brandPop: V(12.62), brand: V(12.98), prodPop: V(13.3), product: V(13.7), pills: V(13.86),
  render: V(15.0), wait: V(15.42), boom: V(16.64), glide: V(17.2),
  tpl: V(19.38), mine: V(20.74), bottle: V(21.86), colors: V(22.58), logo: V(23.22), crazy: V(24.04),
  bags: V(25.0), bagsIn: V(26.1), shoes: V(26.6), perfume: V(27.2), flood: V(28.2),
  space: V(31.1), end: V(33.86),
};
export const TOTAL = V(36.33) + 2.2;
