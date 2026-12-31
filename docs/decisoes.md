Alpendre OS - Base Debian: distribuição Linux própria do Fernando, irmã do Alpendre OS base Ubuntu (alpendre-os-ubuntu).

Regras de trabalho
- Responder sempre em português, uma resposta por vez.
- Testes em VM só depois de juntar um lote razoável de alterações.
- Toda correção feita aqui vale também para o alpendre-os-ubuntu e o alpendre-os-pop (e vice-versa), no mesmo trabalho: o que for comum vai para o alpendre-componentes; o que for da distribuição, em todas, respeitando as diferenças de base (veja CLAUDE.md).

Base
- Debian testing, com o codinome fixo (hoje forky, futuro Debian 14) para as máquinas não pularem sozinhas para o próximo testing quando o forky virar estável. Só amd64, kernel padrão do Debian (linux-image-amd64), Secure Boot ligado (shim e GRUB assinados do Debian).
- Repositórios main, contrib, non-free e non-free-firmware (firmwares e driver da NVIDIA).
- Versão: número do Debian + codinome de portal famoso (14 Arco). Codinomes (decididos em 26/12/2026): portais famosos, um por versão grande, na ordem: Arco (atual), Brandemburgo, Capuana, Elvira, Holsten, Ishtar, Leões, Nigra, Rashomon, Sol, Toledo e Zuweila. O codinome é o mesmo nas três edições (Ubuntu, Debian e Pop). O "forky" é o codinome do próprio Debian e só aparece no APT. Em desenvolvimento: "14 Arco dev N" (pacotes 14~devN).
- Sessão ao vivo pelo live-boot/live-config (usuário alpendreos, senha alpendreos), no lugar do casper do Ubuntu.
- Repositórios do Alpendre: alpendre-componentes (peças comuns às duas distribuições), alpendre-os-apt (pacotes das duas, GitHub Pages: pool/comum + pool/forky), alpendre-os-ubuntu, alpendre-os-pop (a versão COSMIC, base Pop!_OS 26.04, decidida em 13/12/2026) e este. Só esses cinco.

Sistema
- O mesmo do Alpendre OS base Ubuntu: KDE Plasma puro, Wayland padrão, sessão X11 opcional, KRDP e xrdp; BTRFS (@ e @home) com Timeshift; Flatpak + Flathub; Firefox (Mozilla) em .deb como navegador padrão (desde 30/12/2026; Brave e Google Chrome são "Programas opcionais", baixados direto de cada empresa, porque os termos do Google não deixam distribuir o Chrome na ISO); Sublime Text; ABNT2 e EUA internacional; zram, impressoras e Bluetooth.
- SourceForge (30/12/2026): https://sourceforge.net/p/alpendre-os/. O "Montar ISO" só envia para lá se a opção for marcada (vem desmarcada), pela chave SSH do segredo SOURCEFORGE_CHAVE. "Testar SourceForge" confere o acesso sem enviar nada.
- Firefox (30/12/2026): o original, sem nenhuma configuração do Alpendre; abre em português do Brasil pelo pacote de idioma (firefox-l10n-pt-br, da Mozilla) e pelo idioma do sistema. As perguntas da primeira abertura ficam (Fernando): a regra de marcas da Mozilla exige autorização para distribuir o Firefox com configurações mudadas. Não criar /etc/firefox/policies.
- Sem Snap (o Debian não tem). Firefox da Mozilla, não o firefox-esr.
- Fora do testing em dez/2026 (voltam quando o Debian devolver): hplip e printer-driver-all (impressoras HP: ficam os outros drivers). O network-manager-sstp (tela da VPN SSTP) voltou e está na ISO desde 30/12/2026.

Edições
- Estrutura pronta para outras áreas de trabalho (GNOME, XFCE, Cinnamon) em config/edicoes/<edição>; hoje só a KDE.

Instalador (Calamares)
- Sessão ao vivo (pendrive): usuário alpendreos, senha temporária alpendreos e nome "Alpendre OS", iguais nas três distribuições (decidido em 18/12/2026; usuário em /etc/live/config.conf.d/alpendre.conf, senha pelo alpendre-senha-ao-vivo.service, que roda só no pendrive). O mesmo serviço desliga o bloqueio automático de tela do KDE, só no pendrive, para a tela não pedir senha no meio da instalação (26/12/2026). Antes: usuário alpendre (live-config; o live-config usava a senha "live").
- O mesmo do Alpendre OS base Ubuntu, copiando o sistema de /run/live/medium/live/filesystem.squashfs.
- NVIDIA nos Opcionais: nvidia-driver do non-free (com DKMS; com Secure Boot ligado o módulo precisa ser registrado no MOK).
- Tela "Opcionais" (30/12/2026, pedido do Fernando): programas em grupos, já abertos: Corporativo (Entrar no domínio, Pasta do scanner, VPN SSTP e VPN PPTP, cada um com a sua caixinha), Navegadores, Escritório, Acesso remoto e Jogos; Terminal, Rede e Desenvolvimento ficam fechados. "Entrar no domínio" e "Pasta do scanner" são do mesmo pacote: desmarcar um só tira ele do menu; desmarcar os dois remove o pacote. As VPNs vêm marcadas.
- Entrada de boot na placa-mãe: "Alpendre OS Portal" (base Debian) e "Alpendre OS Deserto" (base Ubuntu); nomes escolhidos pelo Fernando em 30/12/2026, dos papéis de parede, para não levar a marca da distribuição de base (antes, desde 12/12/2026, "(Debian)" e "(Ubuntu)"; quem já instalou fica com o nome antigo), gravada pelo /usr/lib/alpendre/efi-nome depois do GRUB; o mesmo nome no BOOTX64.CSV do shim, regravado depois de cada apt. Um nome fixo e não o número da versão, porque a entrada é gravada uma vez só e a versão muda nas atualizações. As atualizações do GRUB não mexem mais na placa-mãe (grub2/update_nvram false). A entrada "Alpendre OS", que o grub-install do Ubuntu 26.10 e do Debian grava com o nome do sistema, é apagada junto (23/12/2026): sem isso o Alpendre aparecia duas vezes.
- Menu do GRUB só com dual boot (decidido em 18/12/2026, como no Alpendre Pop, onde o menu fica escondido): o /etc/default/grub.d/99-alpendre-tema.cfg roda o os-prober a cada update-grub; com outro sistema no computador, menu visível por 5 segundos; só com o Alpendre, escondido (GRUB_TIMEOUT_STYLE=hidden, GRUB_TIMEOUT=0; abre segurando Shift ou Esc).
- Menu do GRUB com o tema do Alpendre (pacote alpendre-grub-tema, do alpendre-componentes; decidido em 12/12/2026): fundo Túnel subterrâneo antigo, menu à esquerda num painel escuro com desfoque, seleção em âmbar, textos em português e ícones por sistema (distro-grub-themes, GPL-3.0). GRUB_GFXMODE=1920x1080,auto. Sem o pacote, volta ao Breeze.
- Tela de inicialização (decidido em 20/12/2026, a partir do Zorin num Dell): tema alpendre-plymouth no módulo two-step, o mesmo do tema "bgrt": no centro o logo do fabricante que a placa-mãe guarda (tabela BGRT do UEFI), no mesmo lugar da BIOS e sem a tela piscar; sem ele (VM, PC montado), a porta do Alpendre; embaixo o nome Alpendre OS com o brilho. A Noto Sans vai no initramfs por um gancho do próprio pacote (sem fonte, nenhum texto aparecia).
- Menu do pendrive com o tema do GRUB do Alpendre (20/12/2026), que passou a ter o visual dos temas do Ventoy do Alpendre (sombra à esquerda, sem painel, seleção branca translúcida, ícones na cor da marca): o build copia o alpendre-grub-tema para /boot/grub/themes da ISO (o GRUB assinado já traz gfxterm, gfxmenu, PNG e JPEG).
- Verificação do pendrive com barra de progresso: só no Alpendre Ubuntu (casper-md5check). O live-boot do Debian não tem isso na tela de inicialização (o verify-checksums dele só escreve no terminal).
- ª e º no EUA internacional (23/12/2026, pedido do Fernando): Alt da direita + 9 e Alt da direita + 0, como no Mac, no lugar das aspas simples curvas. É o pacote alpendre-teclado, do alpendre-componentes, igual em todas as versões; ele refaz o ajuste a cada atualização do xkb-data.
- Sessão ao vivo com o fuso do Brasil (23/12/2026): o live-config apagava o /etc/localtime e o relógio ficava três horas adiantado; quem o recria é o 0071-alpendre-fuso, que não vai para o sistema instalado. ping sem administrador: linux-sysctl-defaults.
