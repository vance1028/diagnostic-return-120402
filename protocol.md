# 诊断盒回库清退设备资料

设备消息按 UTF-8 JSON 行传输。登记信息由 body、board、media 和 boot 标识实际组合，媒体槽位可能在启动后重新枚举。旧板消息能回报清理块范围及当前目录，清理需针对确定介质；如果 USB 队列还挂载，同一目录在下次启动时可能重建。新板能回报 keySlot 与 keyGeneration，并有可信的整盘密文分区摘要。密钥槽状态只作为它对应的加密范围的证据。
台账区分 customer、factory 与 aggregate 三类空间。customer 的字节、租期配置和待导出数据归原租期，factory 与不含客户信息的 aggregate 需要保留。逐块清理的范围采用左闭右开块号，不能越过该介质的分区边界。挂载回报与库房移件事实可以乱序。media 提供模拟介质的初始内容，blocks 用块号索引，objects 为可读取的分区对象，startup.refs 用“介质 ID:块号”表示恢复导出时查阅的来源。记录用合成标签表示内容，没有实机数据。
boardBackup 描述板载备份目录的可恢复条目。启动时媒体不齐仍可能从板载镜像读到记录。目录项带 class，恢复许可和保留范围需要区分。cryptoFixture 中 AES-256-GCM 的 nonce、tag、ciphertext 和测试密钥为 Base64。测试密钥代表模拟设备存在的密钥槽内容，用于复现可读取的旧租期数据，只在合成场景有效。明文队列不使用该密钥。
