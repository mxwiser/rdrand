#include <stdint.h>

#define RDRAND_RETRY_LIMIT 10
#define RDSEED_RETRY_LIMIT 100

// Linux build: gcc -shared -fPIC -O2 -o librdrand.so rdrand.c
// Windows (MinGW) build: gcc -shared -O2 -o librdrand.dll rdrand.c
int is_rdrand_supported(void)
{
    uint32_t eax = 1, ebx = 0, ecx = 0, edx = 0;
    __asm__ volatile(
        "cpuid"
        : "=a"(eax), "=b"(ebx), "=c"(ecx), "=d"(edx)
        : "a"(eax));
    return (int)((ecx >> 30) & 1u);
}

uint32_t rdrand32(void)
{
    uint32_t rand = 0;
    unsigned char ok = 0;
    for (int i = 0; i < RDRAND_RETRY_LIMIT; i++)
    {
        __asm__ volatile(
            "rdrand %%eax; setc %0"
            : "=r"(ok), "=a"(rand)
            :
            : "cc");
        if (ok)
        {
            return rand;
        }
    }
    return 0;
}

uint32_t rdseed32(void)
{
    uint32_t rand = 0;
    unsigned char ok = 0;
    for (int i = 0; i < RDSEED_RETRY_LIMIT; i++)
    {
        __asm__ volatile(
            "rdseed %%eax; setc %0"
            : "=r"(ok), "=a"(rand)
            :
            : "cc");
        if (ok)
        {
            return rand;
        }
    }
    return 0;
}

uint64_t rdrand64(void)
{
    uint64_t rand = 0;
    unsigned char ok = 0;
    for (int i = 0; i < RDRAND_RETRY_LIMIT; i++)
    {
        __asm__ volatile(
            "rdrand %%rax; setc %0"
            : "=r"(ok), "=a"(rand)
            :
            : "cc");
        if (ok)
        {
            return rand;
        }
    }
    return 0;
}

uint64_t rdseed64(void)
{
    uint64_t rand = 0;
    unsigned char ok = 0;
    for (int i = 0; i < RDSEED_RETRY_LIMIT; i++)
    {
        __asm__ volatile(
            "rdseed %%rax; setc %0"
            : "=r"(ok), "=a"(rand)
            :
            : "cc");
        if (ok)
        {
            return rand;
        }
    }
    return 0;
}
