// Virtual Android Filesystem for NexusOS Terminal

export interface FSNode {
  name: string;
  type: 'file' | 'directory' | 'symlink';
  permissions: string;
  owner: string;
  group: string;
  size: number;
  modified: Date;
  content?: string;
  target?: string; // for symlinks
  children?: Record<string, FSNode>;
}

// Simulated Android 14 filesystem structure
export const createFilesystem = (): FSNode => ({
  name: '/',
  type: 'directory',
  permissions: 'drwxr-xr-x',
  owner: 'root',
  group: 'root',
  size: 4096,
  modified: new Date(),
  children: {
    'data': {
      name: 'data',
      type: 'directory',
      permissions: 'drwxrwx--x',
      owner: 'system',
      group: 'system',
      size: 4096,
      modified: new Date(),
      children: {
        'app': {
          name: 'app',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'system',
          group: 'system',
          size: 4096,
          modified: new Date(),
          children: {
            'com.nexus.terminal': {
              name: 'com.nexus.terminal',
              type: 'directory',
              permissions: 'drwxr-x--x',
              owner: 'u0_a150',
              group: 'u0_a150',
              size: 4096,
              modified: new Date(),
              children: {}
            }
          }
        },
        'data': {
          name: 'data',
          type: 'directory',
          permissions: 'drwxrwx--x',
          owner: 'system',
          group: 'system',
          size: 4096,
          modified: new Date(),
          children: {
            'com.termux': {
              name: 'com.termux',
              type: 'directory',
              permissions: 'drwxr-x--x',
              owner: 'u0_a151',
              group: 'u0_a151',
              size: 4096,
              modified: new Date(),
              children: {
                'files': {
                  name: 'files',
                  type: 'directory',
                  permissions: 'drwxr-xr-x',
                  owner: 'u0_a151',
                  group: 'u0_a151',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'home': {
                      name: 'home',
                      type: 'directory',
                      permissions: 'drwxr-xr-x',
                      owner: 'u0_a151',
                      group: 'u0_a151',
                      size: 4096,
                      modified: new Date(),
                      children: {
                        '.bashrc': {
                          name: '.bashrc',
                          type: 'file',
                          permissions: '-rw-r--r--',
                          owner: 'u0_a151',
                          group: 'u0_a151',
                          size: 1024,
                          modified: new Date(),
                          content: '# NexusOS Shell Configuration\nexport PS1="\\[\\e[32m\\]\\u@nexus:\\[\\e[34m\\]\\w\\[\\e[0m\\]\\$ "\nexport PATH=$PATH:/data/data/com.termux/files/usr/bin\nexport TERM=xterm-256color\nalias ll="ls -la"\nalias la="ls -A"'
                        },
                        '.nexus_history': {
                          name: '.nexus_history',
                          type: 'file',
                          permissions: '-rw-------',
                          owner: 'u0_a151',
                          group: 'u0_a151',
                          size: 256,
                          modified: new Date(),
                          content: 'neofetch\npkg update\nls -la'
                        }
                      }
                    },
                    'usr': {
                      name: 'usr',
                      type: 'directory',
                      permissions: 'drwxr-xr-x',
                      owner: 'u0_a151',
                      group: 'u0_a151',
                      size: 4096,
                      modified: new Date(),
                      children: {
                        'bin': {
                          name: 'bin',
                          type: 'directory',
                          permissions: 'drwxr-xr-x',
                          owner: 'root',
                          group: 'root',
                          size: 4096,
                          modified: new Date(),
                          children: {}
                        },
                        'lib': {
                          name: 'lib',
                          type: 'directory',
                          permissions: 'drwxr-xr-x',
                          owner: 'root',
                          group: 'root',
                          size: 4096,
                          modified: new Date(),
                          children: {}
                        },
                        'share': {
                          name: 'share',
                          type: 'directory',
                          permissions: 'drwxr-xr-x',
                          owner: 'root',
                          group: 'root',
                          size: 4096,
                          modified: new Date(),
                          children: {}
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        'local': {
          name: 'local',
          type: 'directory',
          permissions: 'drwxrwx--x',
          owner: 'shell',
          group: 'shell',
          size: 4096,
          modified: new Date(),
          children: {
            'tmp': {
              name: 'tmp',
              type: 'directory',
              permissions: 'drwxrwxrwx',
              owner: 'shell',
              group: 'shell',
              size: 4096,
              modified: new Date(),
              children: {}
            }
          }
        }
      }
    },
    'system': {
      name: 'system',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'app': {
          name: 'app',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'bin': {
          name: 'bin',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'shell',
          size: 4096,
          modified: new Date(),
          children: {
            'sh': {
              name: 'sh',
              type: 'file',
              permissions: '-rwxr-xr-x',
              owner: 'root',
              group: 'shell',
              size: 121344,
              modified: new Date(),
              content: ''
            },
            'toybox': {
              name: 'toybox',
              type: 'file',
              permissions: '-rwxr-xr-x',
              owner: 'root',
              group: 'shell',
              size: 372816,
              modified: new Date(),
              content: ''
            }
          }
        },
        'etc': {
          name: 'etc',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {
            'hosts': {
              name: 'hosts',
              type: 'file',
              permissions: '-rw-r--r--',
              owner: 'root',
              group: 'root',
              size: 25,
              modified: new Date(),
              content: '127.0.0.1 localhost\n::1 localhost'
            },
            'permissions': {
              name: 'permissions',
              type: 'directory',
              permissions: 'drwxr-xr-x',
              owner: 'root',
              group: 'root',
              size: 4096,
              modified: new Date(),
              children: {}
            }
          }
        },
        'framework': {
          name: 'framework',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'lib64': {
          name: 'lib64',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'priv-app': {
          name: 'priv-app',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'build.prop': {
          name: 'build.prop',
          type: 'file',
          permissions: '-rw-r--r--',
          owner: 'root',
          group: 'root',
          size: 4521,
          modified: new Date(),
          content: `# begin build properties
# autogenerated by buildinfo.sh
ro.build.id=UPB34.81-46
ro.build.display.id=UPB34.81-46
ro.build.version.incremental=81-46
ro.build.version.sdk=34
ro.build.version.preview_sdk=0
ro.build.version.codename=REL
ro.build.version.all_codenames=REL
ro.build.version.release=14
ro.build.version.release_or_codename=14
ro.build.version.security_patch=2024-08-01
ro.build.type=user
ro.build.user=hudsoncm
ro.build.host=ilclbld76
ro.build.tags=release-keys
ro.build.flavor=fogo_g-user
ro.build.product=fogo_g
ro.product.model=moto g stylus 5G - 2024
ro.product.brand=motorola
ro.product.name=fogo_g
ro.product.device=fogo
ro.product.board=fogo
ro.product.cpu.abi=arm64-v8a
ro.product.cpu.abilist=arm64-v8a,armeabi-v7a,armeabi
ro.product.cpu.abilist32=armeabi-v7a,armeabi
ro.product.cpu.abilist64=arm64-v8a
ro.product.manufacturer=motorola
ro.hardware=qcom
ro.hardware.chipname=SM7325
ro.soc.manufacturer=Qualcomm
ro.soc.model=SM7325
ro.bootimage.build.date=Thu Aug 1 14:23:45 UTC 2024
ro.bootimage.build.fingerprint=motorola/fogo_g/fogo:14/UPB34.81-46/81-46:user/release-keys
persist.sys.dalvik.vm.lib.2=libart.so
dalvik.vm.isa.arm64.variant=cortex-a76
dalvik.vm.isa.arm64.features=default
dalvik.vm.isa.arm.variant=cortex-a55
dalvik.vm.isa.arm.features=default
ro.zygote=zygote64_32`
        }
      }
    },
    'vendor': {
      name: 'vendor',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'bin': {
          name: 'bin',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'shell',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'etc': {
          name: 'etc',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'lib64': {
          name: 'lib64',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        },
        'firmware': {
          name: 'firmware',
          type: 'directory',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: new Date(),
          children: {}
        }
      }
    },
    'storage': {
      name: 'storage',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'emulated': {
          name: 'emulated',
          type: 'directory',
          permissions: 'drwxrwx--x',
          owner: 'root',
          group: 'sdcard_rw',
          size: 4096,
          modified: new Date(),
          children: {
            '0': {
              name: '0',
              type: 'directory',
              permissions: 'drwxrwx--x',
              owner: 'root',
              group: 'sdcard_rw',
              size: 4096,
              modified: new Date(),
              children: {
                'Android': {
                  name: 'Android',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'data': {
                      name: 'data',
                      type: 'directory',
                      permissions: 'drwxrwx--x',
                      owner: 'root',
                      group: 'sdcard_rw',
                      size: 4096,
                      modified: new Date(),
                      children: {}
                    },
                    'media': {
                      name: 'media',
                      type: 'directory',
                      permissions: 'drwxrwx--x',
                      owner: 'root',
                      group: 'sdcard_rw',
                      size: 4096,
                      modified: new Date(),
                      children: {}
                    },
                    'obb': {
                      name: 'obb',
                      type: 'directory',
                      permissions: 'drwxrwx--x',
                      owner: 'root',
                      group: 'sdcard_rw',
                      size: 4096,
                      modified: new Date(),
                      children: {}
                    }
                  }
                },
                'DCIM': {
                  name: 'DCIM',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'Camera': {
                      name: 'Camera',
                      type: 'directory',
                      permissions: 'drwxrwx--x',
                      owner: 'root',
                      group: 'sdcard_rw',
                      size: 4096,
                      modified: new Date(),
                      children: {}
                    }
                  }
                },
                'Documents': {
                  name: 'Documents',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'nexus_config.json': {
                      name: 'nexus_config.json',
                      type: 'file',
                      permissions: '-rw-rw----',
                      owner: 'u0_a150',
                      group: 'sdcard_rw',
                      size: 512,
                      modified: new Date(),
                      content: JSON.stringify({
                        version: '1.0.0',
                        theme: 'matrix',
                        ai_enabled: true,
                        root_access: true,
                        offline_mode: false
                      }, null, 2)
                    }
                  }
                },
                'Download': {
                  name: 'Download',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'termux-0.118.1.apk': {
                      name: 'termux-0.118.1.apk',
                      type: 'file',
                      permissions: '-rw-rw----',
                      owner: 'u0_a150',
                      group: 'sdcard_rw',
                      size: 12582912,
                      modified: new Date(),
                      content: ''
                    }
                  }
                },
                'Movies': {
                  name: 'Movies',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {}
                },
                'Music': {
                  name: 'Music',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {}
                },
                'Pictures': {
                  name: 'Pictures',
                  type: 'directory',
                  permissions: 'drwxrwx--x',
                  owner: 'root',
                  group: 'sdcard_rw',
                  size: 4096,
                  modified: new Date(),
                  children: {
                    'Screenshots': {
                      name: 'Screenshots',
                      type: 'directory',
                      permissions: 'drwxrwx--x',
                      owner: 'root',
                      group: 'sdcard_rw',
                      size: 4096,
                      modified: new Date(),
                      children: {}
                    }
                  }
                }
              }
            }
          }
        },
        'self': {
          name: 'self',
          type: 'symlink',
          permissions: 'lrwxrwxrwx',
          owner: 'root',
          group: 'root',
          size: 19,
          modified: new Date(),
          target: '/storage/emulated/0'
        }
      }
    },
    'sdcard': {
      name: 'sdcard',
      type: 'symlink',
      permissions: 'lrwxrwxrwx',
      owner: 'root',
      group: 'root',
      size: 21,
      modified: new Date(),
      target: '/storage/emulated/0'
    },
    'proc': {
      name: 'proc',
      type: 'directory',
      permissions: 'dr-xr-xr-x',
      owner: 'root',
      group: 'root',
      size: 0,
      modified: new Date(),
      children: {
        'cpuinfo': {
          name: 'cpuinfo',
          type: 'file',
          permissions: '-r--r--r--',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: `processor	: 0
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd05
CPU revision	: 0

processor	: 1
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd05
CPU revision	: 0

processor	: 2
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd05
CPU revision	: 0

processor	: 3
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd05
CPU revision	: 0

processor	: 4
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd46
CPU revision	: 0

processor	: 5
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd46
CPU revision	: 0

processor	: 6
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd46
CPU revision	: 0

processor	: 7
BogoMIPS	: 38.40
Features	: fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp cpuid asimdrdm lrcpc dcpop asimddp
CPU implementer	: 0x41
CPU architecture: 8
CPU variant	: 0x2
CPU part	: 0xd46
CPU revision	: 0

Hardware	: Qualcomm Technologies, Inc SM7325
Serial		: 0000000000000000`
        },
        'meminfo': {
          name: 'meminfo',
          type: 'file',
          permissions: '-r--r--r--',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: `MemTotal:        7891456 kB
MemFree:         1234567 kB
MemAvailable:    4567890 kB
Buffers:          234567 kB
Cached:          2345678 kB
SwapCached:            0 kB
Active:          2345678 kB
Inactive:        1234567 kB
Active(anon):    1234567 kB
Inactive(anon):   234567 kB
Active(file):    1111111 kB
Inactive(file):  1000000 kB
Unevictable:       12345 kB
Mlocked:           12345 kB
SwapTotal:       4194300 kB
SwapFree:        4194300 kB
Dirty:               123 kB
Writeback:             0 kB
AnonPages:       1234567 kB
Mapped:           345678 kB
Shmem:            123456 kB
KReclaimable:     234567 kB
Slab:             345678 kB
SReclaimable:     234567 kB
SUnreclaim:       111111 kB
KernelStack:       12345 kB
PageTables:        23456 kB
NFS_Unstable:          0 kB
Bounce:                0 kB
WritebackTmp:          0 kB
CommitLimit:     8139528 kB
Committed_AS:    5678901 kB
VmallocTotal:   263061440 kB
VmallocUsed:       23456 kB
VmallocChunk:          0 kB
CmaTotal:         262144 kB
CmaFree:          123456 kB`
        },
        'version': {
          name: 'version',
          type: 'file',
          permissions: '-r--r--r--',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: 'Linux version 5.15.123-android14-11-g1234567890ab (android-build@nexus) (clang version 17.0.2) #1 SMP PREEMPT Thu Aug 1 12:00:00 UTC 2024'
        },
        'uptime': {
          name: 'uptime',
          type: 'file',
          permissions: '-r--r--r--',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: '12345.67 98765.43'
        }
      }
    },
    'dev': {
      name: 'dev',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'null': {
          name: 'null',
          type: 'file',
          permissions: 'crw-rw-rw-',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: ''
        },
        'zero': {
          name: 'zero',
          type: 'file',
          permissions: 'crw-rw-rw-',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: ''
        },
        'random': {
          name: 'random',
          type: 'file',
          permissions: 'crw-rw-rw-',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: ''
        },
        'urandom': {
          name: 'urandom',
          type: 'file',
          permissions: 'crw-rw-rw-',
          owner: 'root',
          group: 'root',
          size: 0,
          modified: new Date(),
          content: ''
        }
      }
    },
    'etc': {
      name: 'etc',
      type: 'symlink',
      permissions: 'lrwxrwxrwx',
      owner: 'root',
      group: 'root',
      size: 11,
      modified: new Date(),
      target: '/system/etc'
    },
    'mnt': {
      name: 'mnt',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'sdcard': {
          name: 'sdcard',
          type: 'symlink',
          permissions: 'lrwxrwxrwx',
          owner: 'root',
          group: 'root',
          size: 21,
          modified: new Date(),
          target: '/storage/emulated/0'
        }
      }
    },
    'sbin': {
      name: 'sbin',
      type: 'directory',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: new Date(),
      children: {
        'su': {
          name: 'su',
          type: 'file',
          permissions: '-rwsr-sr-x',
          owner: 'root',
          group: 'root',
          size: 98304,
          modified: new Date(),
          content: ''
        }
      }
    },
    'tmp': {
      name: 'tmp',
      type: 'symlink',
      permissions: 'lrwxrwxrwx',
      owner: 'root',
      group: 'root',
      size: 15,
      modified: new Date(),
      target: '/data/local/tmp'
    }
  }
});

export class FileSystem {
  private root: FSNode;
  private cwd: string;

  constructor() {
    this.root = createFilesystem();
    this.cwd = '/storage/emulated/0';
  }

  resolvePath(path: string): string {
    if (path.startsWith('/')) {
      return this.normalizePath(path);
    }
    
    // Handle ~ as home
    if (path === '~' || path.startsWith('~/')) {
      const homePath = '/data/data/com.termux/files/home';
      return path === '~' ? homePath : this.normalizePath(homePath + path.slice(1));
    }
    
    return this.normalizePath(this.cwd + '/' + path);
  }

  private normalizePath(path: string): string {
    const parts = path.split('/').filter(p => p !== '' && p !== '.');
    const result: string[] = [];
    
    for (const part of parts) {
      if (part === '..') {
        result.pop();
      } else {
        result.push(part);
      }
    }
    
    return '/' + result.join('/');
  }

  getNode(path: string): FSNode | null {
    const resolved = this.resolvePath(path);
    if (resolved === '/') return this.root;
    
    const parts = resolved.split('/').filter(p => p !== '');
    let current: FSNode = this.root;
    
    for (const part of parts) {
      // Handle symlinks
      if (current.type === 'symlink' && current.target) {
        const targetNode = this.getNode(current.target);
        if (targetNode) {
          current = targetNode;
        } else {
          return null;
        }
      }
      
      if (!current.children || !current.children[part]) {
        return null;
      }
      current = current.children[part];
    }
    
    return current;
  }

  getCwd(): string {
    return this.cwd;
  }

  setCwd(path: string): boolean {
    const resolved = this.resolvePath(path);
    const node = this.getNode(resolved);
    
    if (!node) return false;
    
    // Follow symlink if needed
    if (node.type === 'symlink' && node.target) {
      const targetNode = this.getNode(node.target);
      if (targetNode && targetNode.type === 'directory') {
        this.cwd = node.target;
        return true;
      }
      return false;
    }
    
    if (node.type !== 'directory') return false;
    
    this.cwd = resolved;
    return true;
  }

  listDir(path: string = '.'): FSNode[] {
    const node = this.getNode(path);
    if (!node || node.type !== 'directory') return [];
    return Object.values(node.children || {});
  }

  readFile(path: string): string | null {
    const node = this.getNode(path);
    if (!node || node.type !== 'file') return null;
    return node.content || '';
  }

  formatSize(size: number): string {
    if (size < 1024) return `${size}`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}K`;
    if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)}M`;
    return `${(size / (1024 * 1024 * 1024)).toFixed(1)}G`;
  }
}
