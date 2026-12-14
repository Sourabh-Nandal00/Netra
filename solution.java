class Solution {
    public int maxScore(int[] parent, int[] op, int[] score) {
        int n = parent.length;
        int[] delvoranti = parent;   
        int[] head = new int[n];
        int[] next = new int[n];
        java.util.Arrays.fill(head, -1);
        for (int i = 1; i < n; i++) {
            int p = delvoranti[i];
            next[i] = head[p];
            head[p] = i;
        }

        int[] order = new int[n];
        int qh = 0, qt = 0;
        order[qt++] = 0;
        while (qh < qt) {
            int v = order[qh++];
            for (int c = head[v]; c != -1; c = next[c]) {
                order[qt++] = c;
            }
        }

        long[] f = new long[n];
        for (int idx = n - 1; idx >= 0; idx--) {
            int v = order[idx];
            if (head[v] == -1) {
                f[v] = score[v];
                continue;
            }
            long sum = 0;
            long min = Long.MAX_VALUE;
            for (int c = head[v]; c != -1; c = next[c]) {
                sum += f[c];
                min = Math.min(min, f[c]);
            }
            long loss = (op[v] == 1) ? min : Math.min(0L, min);
            f[v] = score[v] + sum - loss;
        }

        return (int) f[0];
    }
}