/* Sieve of Eratosthenes Prime Generator */
(function (SM) {
  SM.algorithms.dcMath.sieve = function (n) {
    var isPrime = new Array(n + 1).fill(true);
    isPrime[0] = false; isPrime[1] = false;
    for (var p = 2; p * p <= n; p++) {
      if (isPrime[p]) {
        for (var m = p * p; m <= n; m += p) isPrime[m] = false;
      }
    }
    var primes = [];
    for (var i = 2; i <= n; i++) if (isPrime[i]) primes.push(i);
    return { isPrime: isPrime, primes: primes };
  };
})(window.StrucMorph);
